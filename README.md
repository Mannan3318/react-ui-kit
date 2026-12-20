# React UI Kit

A modern, responsive UI component library built using React and Vite as part of my Week 3 Full Stack Development Internship at SDM Technology.

The project demonstrates how reusable components can be customized using props, state and React hooks.

## Features

- Reusable Button, Card and Modal components
- Multiple button variants and sizes
- Disabled button states
- Customizable card content
- Interactive modal with custom action buttons
- Keyboard and backdrop modal dismissal
- Modern dark-themed interface
- Responsive design

## Technologies Used

- React.js
- Vite
- JavaScript (ES6+)
- HTML5
- CSS3

## Component Usage

### 1. Button

A reusable button component supporting multiple variants, sizes and click events.

```jsx
import Button from "./components/Button";

<Button
  variant="primary"
  size="medium"
  onClick={() => alert("Button clicked")}
>
  Click Me
</Button>
```

**Supported Props**

| Prop | Description |
|---|---|
| children | Button content |
| variant | primary, secondary, danger, outline |
| size | small, medium, large |
| onClick | Click event handler |
| disabled | Enables or disables the button |
| type | HTML button type |

### 2. Card

A flexible card component that supports customizable titles, descriptions, icons and additional content.

```jsx
import Card from "./components/Card";

<Card
  title="Modern Design"
  description="Clean and reusable UI components."
  icon="🎨"
