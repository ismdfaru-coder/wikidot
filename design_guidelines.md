# Design Guidelines for ChatEdu - Wikipedia AI Assistant

## Design Approach: Reference-Based (ChatGPT)

**Primary Reference**: ChatGPT.com interface
**Rationale**: User explicitly requested ChatGPT-style interface. ChatGPT's design perfectly balances conversational flow with information clarity—ideal for Wikipedia content delivery.

**Core Design Principles**:
- Extreme minimalism with focus on conversation
- Generous whitespace creating breathing room
- Content-first approach with zero visual clutter
- Centered, constrained layouts for optimal reading
- Subtle, refined interactions without distraction

---

## Typography

**Font Stack**: 
- Primary: Inter or similar system font stack (SF Pro, Segoe UI)
- Monospace: For code snippets or technical content from Wikipedia

**Hierarchy**:
- Page Title/Branding: text-lg font-semibold
- Message Content: text-base (16px) font-normal, leading-relaxed (1.625)
- User Prompts: text-base font-normal
- Assistant Responses: text-base font-normal with enhanced line-height
- Timestamps: text-xs opacity-60
- Input Placeholder: text-base opacity-40
- Button Text: text-sm font-medium

**Reading Optimization**: Max-width of 48rem (768px) for message content ensures optimal readability for Wikipedia article content.

---

## Layout System

**Tailwind Spacing Primitives**: Use units of **2, 3, 4, 6, 8, 12, 16, 20** consistently
- Micro spacing: p-2, gap-2 (icon-text pairs, tight elements)
- Standard spacing: p-4, gap-4 (message padding, card spacing)
- Section spacing: py-6, py-8 (vertical rhythm between messages)
- Major spacing: py-12, py-16 (header/footer separation)

**Grid Strategy**:
- Single-column chat layout: max-w-3xl centered
- No multi-column layouts (conversation is linear)
- Full-width input bar at bottom with constrained inner content

**Viewport Usage**:
- Chat area: flex-1 with natural height, overflow-scroll
- Input area: Fixed at bottom, h-auto based on content
- No forced 100vh constraints—allow natural scrolling

---

## Component Library

### Navigation/Header
- Minimal fixed header: h-14 with centered branding
- "New chat" button: Left-aligned, text-sm with subtle hover
- Logo/Title: "ChatEdu" centered or left-aligned
- No heavy navigation—keep it ultra-minimal like ChatGPT

### Chat Container
- Centered column: max-w-3xl mx-auto
- Vertical padding: py-6 between messages
- Smooth scroll behavior for new messages
- Message grouping by sender with temporal spacing

### Message Bubbles
**User Messages**:
- Right-aligned with max-w-2xl
- Padding: px-4 py-3
- Rounded: rounded-2xl
- Clear sender indicator (avatar or label)

**Assistant Messages**:
- Left-aligned, full-width within container
- Padding: px-4 py-6
- No bubble background—clean text on page background
- Avatar/icon: w-8 h-8 rounded-full, positioned top-left

**Wikipedia Content Display**:
- Article title: text-xl font-semibold mb-4
- Article excerpt: Leading paragraph with enhanced line-height
- Read more link: Underlined text-sm with subtle styling
- Image integration: If Wikipedia provides images, display at max-w-md with rounded corners

### Input Area
**Container**: 
- Fixed at bottom with backdrop blur
- Padding: px-4 py-4
- Border-top: Subtle separator

**Input Field**:
- Multi-line textarea with auto-expand
- Padding: px-4 py-3
- Rounded: rounded-2xl
- Border: Subtle 1px border
- Focus state: Enhanced border, no heavy shadows
- Max-height: Limit to ~5 lines before scroll

**Send Button**:
- Icon-only (arrow/send icon from Heroicons)
- Positioned absolute right within input
- Size: w-8 h-8
- Rounded: rounded-lg
- Disabled state when input empty

### Empty State (Initial Load)
**Centered Welcome Screen**:
- Logo/Icon: w-16 h-16 centered
- Headline: "What can I help with?" - text-2xl font-semibold
- Subheadline: "Ask me anything about Wikipedia" - text-base opacity-60
- Suggestion prompts: 3-4 example queries in pill-shaped buttons
  - Layout: Grid gap-3, 2 columns on desktop, 1 on mobile
  - Styling: px-4 py-2.5 rounded-xl with subtle border
  - Text: text-sm

### Loading States
- Typing indicator: Three animated dots when fetching Wikipedia data
- Skeleton: Subtle pulse animation on message placeholder
- No heavy spinners—keep it minimal

### Footer
- Minimal single line: text-xs text-center
- Content: "Powered by Wikipedia" with disclaimers
- Height: py-3
- Subtle separator above

---

## Animations

**Minimal Animation Strategy**:
- Message appearance: Subtle fade-in (200ms) as new messages appear
- Input focus: Smooth border transition (150ms)
- Button hover: Subtle opacity change (100ms)
- Typing indicator: Gentle pulse animation
- NO scroll-triggered animations
- NO page transitions
- NO decorative animations

---

## Images

**Strategy**: No hero images or marketing visuals

**Wikipedia Content Images**:
- When Wikipedia API returns article images, display inline within assistant messages
- Size: max-w-md with aspect-ratio preservation
- Styling: rounded-lg with subtle shadow
- Position: Below article title, above excerpt text
- Caption: text-sm opacity-75 if provided by API

**Icons**:
- Use Heroicons exclusively (outline style for UI, solid for active states)
- Send icon, new chat icon, menu icon (if needed)
- User avatar placeholder: Simple circle with initials or icon

**Branding**:
- Logo: Simple text-based "ChatEdu" or minimal icon
- No elaborate graphics—maintain ChatGPT's text-centric approach

---

## Responsive Behavior

**Mobile (< 768px)**:
- Reduce max-width to full viewport with px-4 padding
- Stack all elements vertically
- Input area remains fixed at bottom
- Reduce message padding to px-3 py-2.5
- Collapse any multi-column suggestion grids to single column

**Desktop (≥ 768px)**:
- Max-w-3xl centered chat container
- Generous horizontal whitespace (natural centering)
- Input area constrained to match chat width
- Maintain px-6 minimum horizontal padding

---

## Implementation Notes

- Focus on **conversation flow**—every element should support the chat metaphor
- Wikipedia content should feel like natural assistant responses, not embedded widgets
- Maintain ChatGPT's signature spaciousness and clarity
- Use Wikipedia article structure (title, summary, image if available) consistently
- Auto-scroll to newest message on send
- Clear visual distinction between user queries and Wikipedia-sourced responses