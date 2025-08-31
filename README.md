# Dynamic Form Builder

A React TypeScript application that allows users to dynamically create and customize forms. Built with modern React hooks and TypeScript for type safety.

## Features

- **Dynamic Form Building**: Add, remove, and customize form fields in real-time
- **Multiple Field Types**: Support for text, email, number, and textarea inputs
- **Field Customization**: Edit field labels, types, and required status
- **Live Preview**: See your form as you build it
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **TypeScript**: Full type safety and IntelliSense support

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd dynamic-form
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── DynamicForm.tsx    # Main dynamic form component
│   └── DynamicForm.css    # Component styles
├── App.tsx                # Main app component
├── App.css               # App-level styles
└── index.tsx             # App entry point
```

## How to Use

1. **Add Fields**: Click the "+ Add Field" button to add new form fields
2. **Customize Fields**:
   - Edit field labels by typing in the label input
   - Change field types using the dropdown (text, email, number, textarea)
   - Toggle required status with the checkbox
3. **Remove Fields**: Click the "Remove" button to delete unwanted fields
4. **Preview & Test**: Use the form preview section to test your dynamic form
5. **Submit**: Fill out the form and click submit to see the collected data

## Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **CSS3** - Modern styling with Grid and Flexbox
- **Create React App** - Zero-configuration build tool

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Future Enhancements

- Field validation rules
- Form templates and presets
- Export/import form configurations
- More field types (checkbox, radio, select, etc.)
- Form analytics and data visualization
