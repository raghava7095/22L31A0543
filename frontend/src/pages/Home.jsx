import { useState } from "react";
import { shortenUrl } from "../services/api";
import { Button, TextField, Typography } from "@mui/material";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = async () => {
    const res = await shortenUrl(url);
    setShortUrl(res.shortUrl);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h4">URL Shortener</Typography>
      <TextField 
        label="Enter URL" 
        fullWidth 
        value={url} 
        onChange={(e) => setUrl(e.target.value)} 
        style={{ margin: "1rem 0" }}
      />
      <Button variant="contained" onClick={handleShorten}>Shorten</Button>
      {shortUrl && (
        <Typography variant="h6" style={{ marginTop: "1rem" }}>
          Shortened URL: <a href={shortUrl}>{shortUrl}</a>
        </Typography>
      )}
    </div>
  );
}
