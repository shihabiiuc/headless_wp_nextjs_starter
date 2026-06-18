import React from "react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          Content from{" "}
          <a href="https://wordpress.org" target="_blank" rel="noreferrer">
            WordPress
          </a>{" "}
          · Rendered by{" "}
          <a href="https://nextjs.org" target="_blank" rel="noreferrer">
            Next.js
          </a>
        </p>
      </div>
    </footer>
  );
}
