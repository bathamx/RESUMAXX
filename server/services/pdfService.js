
import { PDFParse } from "pdf-parse";

const extractPDFText = async (filePath) => {
  let parser;

  try {
    parser = new PDFParse({
      url: filePath,
    });

    const result = await parser.getText();

    const extractedText = result.text?.trim();

    if (!extractedText) {
      throw new Error(
        "No readable text found. Please upload a text-based PDF."
      );
    }

    return extractedText;
  } catch (error) {
    console.error("PDF extraction failed:", error.message);
    throw new Error(
      error.message || "Unable to extract text from the uploaded PDF."
    );
  } finally {
    if (parser) {
      await parser.destroy();
    }
  }
};

export default extractPDFText;
