# Gift shop sales, a Power BI project

Three report pages (Overview, Products, Customers) on a year of online gift shop sales. Open `Gift shop sales.pbip` in a recent Power BI Desktop, then press **Refresh**. If asked how to connect, choose **Anonymous**. The data loads from the `data` folder on the live website.

- `Gift shop sales.SemanticModel`: six tables, six relationships and 14 described measures, in TMDL
- `Gift shop sales.Report`: the report pages, in PBIR
- `data`: the cleaned CSV files
- `index.html`: a browser preview drawn from the same data. It is not a Power BI screenshot.

**Checked:** Microsoft's report validator, Microsoft's published file schemas, and the model read back with Microsoft's Analysis Services library. The project opens and loads its data in Power BI Desktop, and the Overview page's figures and monthly sales match a separate calculation (`power-bi-desktop-overview.png`). **Not yet checked there with data:** the Products and Customers pages.

Data: Chen, D. (2015). [Online Retail](https://doi.org/10.24432/C5BW33). UCI Machine Learning Repository, CC BY 4.0. Cleaned and summarised.
