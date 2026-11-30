# REACT COMPONENTS

> React components are independent, reusable pieces of code that return UI elements, acting like building blocks for your application

They take input( props ) , manage their own internal data ( state) and decribe what should appear on the screen using JSx

**Function Components**. Modern React uses plain JavaScript functions to define components. (Legacy codebases sometimes use ES6 classes, though functions with Hooks are the standard.) 

React
 +3
**Capitalization Rule**. Component names must always start with an uppercase letter (e.g., Greeting, not greeting) so React can tell them apart from standard HTML tags. 

React – A JavaScript library for building user interfaces
 +2
**Props (Properties)**. Components accept read-only arguments passed down from parent components, similar to HTML attributes. 

React – A JavaScript library for building user interfaces
 +1
**Composition**. You can nest components inside other components to build complex interfaces out of small, manageable parts

```jsx
// 1. Define a component that accepts a "name" prop
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// 2. Compose it inside a parent component
export default function App() {
  return (
    <div>
      <Greeting name="Alice" />
      <Greeting name="Bob" />
    </div>
  );
}

```