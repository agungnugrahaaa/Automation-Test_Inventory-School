const path = require("path");
const { mergeFiles } = require("junit-report-merger");

const outputFile = path.join(__dirname, "results", "combined.xml");

const inputFiles = ["./results/units/*.xml", "./results/e2e/*.xml"];

try {
  await mergeFiles(outputFile, inputFiles);
  console.log("Merged, check ./results/combined.xml");
} catch (err) {
  console.error(error);
}

// node utils/merge.js
