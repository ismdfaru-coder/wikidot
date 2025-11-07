import MessageBubble from '../MessageBubble';

export default function MessageBubbleExample() {
  return (
    <div className="space-y-4">
      <MessageBubble 
        role="user" 
        content="What is the Solar System?" 
        timestamp={new Date()}
      />
      <MessageBubble 
        role="assistant" 
        content="The Solar System is the gravitationally bound system of the Sun and the objects that orbit it. It formed 4.6 billion years ago from the gravitational collapse of a giant interstellar molecular cloud. The vast majority (99.86%) of the system's mass is in the Sun, with most of the remaining mass contained in the planet Jupiter." 
        timestamp={new Date()}
      />
    </div>
  );
}
