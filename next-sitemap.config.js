/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.dotnitron.com", // Replace with your website URL
  generateRobotsTxt: true, // Optionally generate robots.txt with sitemap
  robotsTxtOptions: {
    additionalSitemaps: [
      "https://www.dotnitron.com/sitemap-2.xml", // Link to your static sitemap
    ],
  },
};