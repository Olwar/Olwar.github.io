import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { enHead, fiHead, courseHead } from "./copy";
export { homeGraph, courseGraph, llmsTxt, pageUrl } from "./seo";

export function render(url = "/") {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
