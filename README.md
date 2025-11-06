Working with p5.js

Installation:

- Install the p5.vscode extension, open your command bar (CTrl + Shift + P for Windows users) and type "Create p5.js project’. A new sketch.js file should be generated for you and you're ready to go!
- Non VS Code users are also welcome to use the p5 Web Editor: https://editor.p5js.org/

There are two functions to every sketch: setup() and draw()

- setup() runs once at the very beginning of the sketch and is where we specify the width and height of our canvas
- draw() runs continuously unless you call the noLoop() function. By default, most monitors run the draw function 60 times per second, but this can be changed using the frameRate() function.

Project scope:

For this project, I wanted to explore the creative potential of p5.js as a tool for enhancing user experience during moments of waiting (e.g. loading screens and online queues). Inspired by my own experiences waiting in virtual lines for concert tickets, I wanted to investigate how simple, interactive animations could transform that time from stressful and passive to calm and engaging. While the individual demos are small in scale, they aim to demonstrate how creative coding can make digital waiting feel more enjoyable.

I created three small interactive animations, each exploring a different way to make waiting more engaging:

- Guided breathing: a simple circle expands and contracts slowly, encouraging users to inhale and exhale as they wait. Built using smooth timing logic and the setTimeout() function to simulate a loading state, this animation aims to create a calm, mindful experience.
- Popping bubbles: Multiple moving circles appear across the canvas and users can click to pop them. This playful sketch adds a sense of light interaction and helps pass perceived waiting time in a fun way.
- Colouring the screen: Users can drag their cursor to fill the the cavas with colour, creating a soothing and creative outlet while a page loads.

Project management:

To stay organised throughout the project, I used Trello to plan and track my daily progress. I found that using a Kanban board as a daily planner worked best for me, instead of the usual “to-do”, “in progress”, and “completed” structure. Adding a daily goal card with what I wanted to achieve by the end of play helped me stay motivated and gave each day a clear sense of direction.

<img width="1280" height="712" alt="Image" src="https://github.com/user-attachments/assets/ee2b2320-506f-4718-be1f-f635c1e9b1d5" />

Further development:

Given more time, I would like to have explored how accessibility and inclusivity can be further integrated into my p5 sketches (e.g. using the describe() function to generate screen reader–friendly descriptions for visually impaired users). I’d also be interested in conducting user research to investigate how different styles of loading animations affect a user’s perceived wait time and emotional response, providing deeper insight into how motion and interaction can enhance (or hinder) the overall user experience.

Resources:

- The p5 documentation is really very good. They market their materials as if a user is new to JavaScript, referencing MDN Web Docs where appropriate - a nice touch that shows p5 is designed to be accessible, not just for established coders. Their docs include examples, tutorials, a reference guide and also an opportunity to contribute to the community as it is open-source.
- Patt Vira's work using p5.js is outstanding, particularly with regards to her data visualisation demonstrations. I thoroughly recommend her YouTube channel for learning and inspiration.
- I also found The Coding Train to be a valuable resource. Dan's enthusiasm shines through, although some videos can be a bit overstimulating on the eyes and ears!
