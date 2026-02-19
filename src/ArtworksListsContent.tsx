import { useEffect, useState } from "react";
import type { ArtworkProps } from "./types/ArtworkProps";
import ArtworksPreview from "./ArtworksPreview.tsx";

export default function ArtworksListsContent () {
  const [numArtworks, setNumArtworks] = useState(5);
  const [artworks, setArtworks] = useState<ArtworkProps[]>([]);

  useEffect(() => {
    async function getArtworks() {
      const res = await fetch(`https://api.artic.edu/api/v1/artworks?limit=${numArtworks}`);
      const jsonRes = await res.json();
      setArtworks(jsonRes.data);
    }
    getArtworks().catch((err) => console.log(err));
}, [numArtworks]);

    return (
        <div>
            <input type="number" placeholder="Number of artworks" value={numArtworks} min={1} max={100}
            onChange={(e) => setNumArtworks(Number(e.target.value))}></input>
            <p>Number of Artworks: {numArtworks}</p>
            <div>
                {
                    artworks.map((a) => 
                    {
                        return  <ArtworksPreview key={a.id} artwork={a} />
                    }
                )
                }
            </div>
        </div>
    )
}