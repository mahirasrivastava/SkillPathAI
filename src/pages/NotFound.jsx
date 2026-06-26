import React from "react";

export default function NotFound() {
  return (
    <div className="text-center mt-5">
      <h1>404</h1>
      <h3>Oops! Page Not Found</h3>
      <a href="/" className="btn btn-primary mt-3">
        Go Back Home
      </a>
    </div>
  );
}