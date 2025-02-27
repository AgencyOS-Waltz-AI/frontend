interface SeriesData {
  name: string;
  data: number[]; // Assuming series data is an array of numbers
}

interface Chart {
  title: string;
  options: {
    xaxis: {
      categories: string[]; 
    };
  };
  series: SeriesData[]; // Array of series data
}

export const exportCSV = (charts: Chart[]) => {
    let csvContent = "data:text/csv;charset=utf-8,";
  
    charts.forEach((chart: Chart) => {
      const { title, options, series } = chart;
      const labels = options.xaxis.categories;
  
      csvContent += `\n${title}\n`; // Add chart title
      csvContent += `Category, ${series?.map((s:SeriesData) => s.name).join(", ")}\n`; // Header row
  
      labels?.forEach((label:string, index:number) => {
        const row = [label, ...series.map((s:SeriesData) => s.data[index])].join(", ");
        csvContent += row + "\n"; // Add each row
      });
    });
  
    // Create a CSV file and download
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "charts_data.csv");
    document.body.appendChild(link);
    link.click();
  };
  