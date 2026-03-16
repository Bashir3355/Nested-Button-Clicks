Nested Button Clicks (Event Propagation in React)
Project Description

In this project, I built a small React application using Vite to demonstrate how event propagation works. Event propagation, also known as bubbling, happens when an event on a child element also triggers the event handler of its parent element.

To demonstrate this concept, I created a component that contains a clickable outer container and a button inside it. Normally, clicking the inner button would also trigger the outer container’s click event. However, I used event.stopPropagation() to stop the event from bubbling up to the parent container.

This project helped me understand how React handles click events and how I can control them when working with nested elements.

Project Objective

The main goal of this assignment was to learn how events behave in nested elements and how to control that behavior.

In this project I practiced:

Handling click events in React

Understanding event bubbling

Using event.stopPropagation()

Creating and using React components

Controlling user interaction in nested elements

How the Application Works

The application contains two clickable elements.

Outer Container
When I click the outer container, a message appears showing that the outer container was clicked.

Inner Button
Inside the container, there is a button. When I click this button, a different message appears saying that the inner button was clicked.

Because I used event.stopPropagation() in the inner button’s click handler, the click event does not reach the outer container.

Expected Behavior

When I click the outer container, I see the message:
Outer container clicked!

When I click the inner button, I see the message:
Inner button clicked!

When I click the inner button, the outer container message does not appear.

How to Run the Project

To run this project locally, I followed these steps:

Open the terminal.

Create the project with Vite:

npm create vite@latest event-propagation-assignment -- --template react

Navigate to the project folder:

cd event-propagation-assignment

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local development link shown in the terminal (usually http://localhost:5173).

Project Structure
src/
  NestedButtons.jsx
  App.jsx
  main.jsx
  index.css

NestedButtons.jsx contains the nested container and button logic.

App.jsx imports and displays the component.

main.jsx renders the React application.

index.css contains basic styling for the interface.

Test Cases
Normal Test Cases

I clicked the outer container and confirmed that the outer message appeared.

I clicked the inner button and confirmed that the inner message appeared.

I clicked the outer container again to confirm it continued to work properly.

Edge Test Cases

I clicked the inner button several times and confirmed that the outer message never appeared.

I clicked inside the outer container but not on the inner button and confirmed that only the outer message appeared.

I refreshed the page and tested the clicks again to confirm the behavior remained correct.

GitHub Submission

After completing the project, I uploaded the code to a public GitHub repository. The repository includes all project files along with this README file.
