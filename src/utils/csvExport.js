import { utils, writeFile } from "xlsx";

export const exportToCSV = (expenses, filename = "expenses.csv") => {
  if (!expenses || expenses.length === 0) {
    alert("No expenses to export!");
    return;
  }
  const worksheet = utils.json_to_sheet(expenses);
  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, "Expenses");
  writeFile(workbook, filename);
};
