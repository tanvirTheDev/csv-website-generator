# CSV-to-Website Generator

A Node.js script that reads a CSV file and generates multiple React web applications - one app per CSV row.

## Features

- 📊 Reads data from `websites.csv`
- ⚛️ Generates complete React applications
- 🎲 Random word selection from pipe-separated options
- 🔄 Dynamic content replacement from CSV data
- 📁 Independent, runnable React apps

## Project Structure

```
project-root/
├── websites.csv          # Input data file
├── template/             # React template
│   ├── public/
│   ├── src/
│   │   ├── App.js        # Template with special syntax
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
├── generate.js           # Generator script
├── package.json          # Main project config
└── README.md
```

## Template Syntax

### Random Word Selection

Use `[[ option1 | option2 | option3 ]]` to randomly select one word:

```jsx
<h1>[[ Quick | Fast | Speedy ]] delivery service in dhaka.</h1>
// Output: <h1>Fast delivery service in dhaka.</h1>
```

### Variable Replacement

Use `{{ variableName }}` to replace with CSV data:

```jsx
<p>Phone: {{ phone }}</p>
<p>Address: {{ address }}</p>
// Output:
// <p>Phone: 01712345678</p>
// <p>Address: House 12, Road 5, Banani, Dhaka</p>
```

## CSV Format

The `websites.csv` file should have the following structure:

```csv
domain,title,description,phone,address
foodexpress.com,Food Express,Delicious meals delivered fast,01712345678,"House 12, Road 5, Banani, Dhaka"
techhubbd.com,Tech Hub BD,Your trusted tech partner,01898765432,"Level 4, Block B, Dhanmondi, Dhaka"
bookbazaar.com,Book Bazaar,Buy and sell books online,01911223344,"Shop 22, New Market, Chittagong"
```

## Installation & Usage

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Generate websites:**

   ```bash
   npm start
   ```

   or

   ```bash
   node generate.js
   ```

3. **Run a generated website:**
   ```bash
   cd build/[domain-name]
   npm install
   npm start
   ```

## Generated Output

After running the generator, you'll find individual React apps in the `/build` directory:

```
/build
  /foodexpress.com
    /src
    /public
    package.json
  /techhubbd.com
    /src
    /public
    package.json
  /bookbazaar.com
    /src
    /public
    package.json
```

Each generated folder is a complete, independent React application that can be run separately.

## Requirements

- Node.js 14.0.0 or higher
- npm or yarn

## Dependencies

- `csv-parser`: For parsing CSV files
- `react`: For the generated web applications
- `react-scripts`: For running React apps

## License

MIT
