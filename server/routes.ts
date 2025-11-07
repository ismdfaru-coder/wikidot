import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "@shared/schema";
import axios from "axios";
import { z } from "zod";
import * as cheerio from "cheerio";

const WIKIPEDIA_CLIENT_ID = "2cf09ba716cae4f52f371a88290622ed";
const WIKIPEDIA_CLIENT_SECRET = process.env.WIKIPEDIA_CLIENT_SECRET || "";

let accessToken: string = "";
let tokenExpiry: number = 0;

async function getWikipediaAccessToken(): Promise<string> {
  if (accessToken && Date.now() < tokenExpiry) {
    return accessToken;
  }

  if (!WIKIPEDIA_CLIENT_SECRET) {
    throw new Error("Wikipedia client secret not configured");
  }

  try {
    const response = await axios.post(
      "https://meta.wikimedia.org/w/rest.php/oauth2/access_token",
      new URLSearchParams({
        grant_type: "client_credentials",
        client_id: WIKIPEDIA_CLIENT_ID,
        client_secret: WIKIPEDIA_CLIENT_SECRET,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "ChatEdu/1.0 (https://chatedu.replit.app; educational Wikipedia chat assistant)",
        },
      }
    );

    accessToken = response.data.access_token;
    tokenExpiry = Date.now() + 3.5 * 60 * 60 * 1000;
    return accessToken;
  } catch (error) {
    console.error("Failed to get Wikipedia access token:", error);
    throw new Error("Failed to authenticate with Wikipedia API");
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/messages", async (req, res) => {
    try {
      const messages = await storage.getMessages();
      res.json(messages);
    } catch (error) {
      console.error("Failed to get messages:", error);
      res.status(500).json({ error: "Failed to retrieve messages" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const validatedData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(validatedData);
      res.json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid message data", details: error.errors });
      }
      console.error("Failed to create message:", error);
      res.status(500).json({ error: "Failed to save message" });
    }
  });

  app.delete("/api/messages", async (req, res) => {
    try {
      await storage.clearMessages();
      res.json({ success: true });
    } catch (error) {
      console.error("Failed to clear messages:", error);
      res.status(500).json({ error: "Failed to clear messages" });
    }
  });

  app.post("/api/search", async (req, res) => {
    try {
      const searchSchema = z.object({
        query: z.string().min(1, "Query cannot be empty"),
      });
      
      const { query } = searchSchema.parse(req.body);

      const token = await getWikipediaAccessToken();

      const searchResponse = await axios.get(
        `https://en.wikipedia.org/w/api.php`,
        {
          params: {
            action: "query",
            list: "search",
            srsearch: query,
            format: "json",
            srlimit: 1,
          },
          headers: {
            Authorization: `Bearer ${token || ""}`,
            "User-Agent": "ChatEdu/1.0 (https://chatedu.replit.app; educational Wikipedia chat assistant)",
          },
        }
      );

      if (!searchResponse.data.query?.search?.length) {
        return res.json({
          content: `I couldn't find any Wikipedia articles about "${query}". Could you try rephrasing your question or asking about something else?`,
        });
      }

      const topResult = searchResponse.data.query.search[0];
      const pageTitle = topResult.title;

      const pageResponse = await axios.get(
        `https://en.wikipedia.org/w/api.php`,
        {
          params: {
            action: "parse",
            page: pageTitle,
            prop: "text|sections",
            format: "json",
            formatversion: 2,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "User-Agent": "ChatEdu/1.0 (https://chatedu.replit.app; educational Wikipedia chat assistant)",
          },
        }
      );

      if (!pageResponse.data.parse) {
        return res.json({
          content: `I found an article titled "${pageTitle}" but couldn't retrieve its content. Please try another search.`,
        });
      }

      const htmlContent = pageResponse.data.parse.text;
      const sections = pageResponse.data.parse.sections || [];
      
      let content = `**${pageTitle}**\n\n`;
      
      const $ = cheerio.load(htmlContent);
      
      $('.infobox, .thumb, .mw-editsection, .reference, sup, .error, .navbox, .mw-empty-elt').remove();
      
      const firstParagraphs = $('p').slice(0, 2).map((_, el) => {
        return $(el).text().trim();
      }).get().filter(text => text.length > 50);
      
      if (firstParagraphs.length > 0) {
        content += firstParagraphs.join('\n\n') + '\n\n';
      }
      
      const tables = $('table.wikitable').first();
      if (tables.length > 0) {
        content += '**Key Information:**\n\n';
        
        const headers: string[] = [];
        const headerRow = tables.find('tr').first();
        headerRow.find('th').each((_, th) => {
          const headerText = $(th).text().trim();
          const cleanHeader = headerText.replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim();
          if (cleanHeader && cleanHeader.length < 50) {
            headers.push(cleanHeader);
          }
        });
        
        const allDataRows = tables.find('tr').slice(1);
        const rows: string[][] = [];
        let hasMoreRows = false;
        
        allDataRows.each((idx, tr) => {
          if (idx >= 10) {
            hasMoreRows = true;
            return false;
          }
          const cells: string[] = [];
          $(tr).find('td, th').each((_, cell) => {
            let cellText = $(cell).text().trim();
            cellText = cellText.replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim();
            if (cellText.length > 100) {
              cellText = cellText.substring(0, 100) + '...';
            }
            cells.push(cellText);
          });
          if (cells.length > 0 && cells.some(c => c.length > 0)) {
            rows.push(cells);
          }
        });
        
        rows.forEach((row, idx) => {
          content += `${idx + 1}. `;
          let mainItem = '';
          const details: string[] = [];
          
          const primaryColumnIndex = headers.findIndex(h => {
            const lower = h.toLowerCase();
            return lower.includes('name') || lower.includes('building') || 
                   lower.includes('title') || lower.includes('person') ||
                   lower.includes('place') || lower.includes('item');
          });
          
          const hasPrimaryColumn = primaryColumnIndex >= 0 && primaryColumnIndex < row.length;
          
          row.forEach((cell, cellIdx) => {
            if (!cell) return;
            
            const header = headers[cellIdx] || '';
            
            if (hasPrimaryColumn && cellIdx === primaryColumnIndex) {
              mainItem = cell;
            } else if (!hasPrimaryColumn && cellIdx === 1 && row.length > 1) {
              mainItem = cell;
            } else {
              if (header) {
                details.push(`${header}: ${cell}`);
              } else {
                details.push(cell);
              }
            }
          });
          
          if (mainItem) {
            content += `**${mainItem}**`;
            if (details.length > 0) {
              content += ` - ${details.join(', ')}`;
            }
          } else if (details.length > 0) {
            content += details.join(', ');
          }
          content += '\n';
        });
        
        if (hasMoreRows) {
          content += '\n*...and more entries available on Wikipedia*\n';
        }
      }

      content += `\n*Source: [Wikipedia - ${pageTitle}](https://en.wikipedia.org/wiki/${encodeURIComponent(pageTitle.replace(/ /g, '_'))})*`;

      res.json({ content });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid search query", details: error.errors });
      }
      console.error("Wikipedia API error:", error);
      res.status(500).json({
        error: "Failed to fetch information from Wikipedia",
      });
    }
  });

  app.get("/api/featured", async (req, res) => {
    try {
      const token = await getWikipediaAccessToken();
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");

      const response = await axios.get(
        `https://api.wikimedia.org/feed/v1/wikipedia/en/featured/${year}/${month}/${day}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "User-Agent": "ChatEdu/1.0 (https://chatedu.replit.app; educational Wikipedia chat assistant)",
          },
        }
      );

      res.json(response.data);
    } catch (error) {
      console.error("Failed to fetch featured article:", error);
      res.status(500).json({
        error: "Failed to fetch featured article",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
