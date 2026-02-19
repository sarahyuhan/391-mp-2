import styled from "styled-components";
import type { ArtworkProps } from "./types/ArtworkProps";

const ArtworkPreviewDiv = styled.div`
    margin: 10px;
    padding: 4px;
    width: 400px;
    background-color: lightblue;
`;

export default function ArtworksPreview({ artwork }: { artwork: ArtworkProps }) {
  const imageUrl = artwork.image_id
    ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
    : null;

  return (
    <ArtworkPreviewDiv>
      <h2>{artwork.title}</h2>
      <p><strong>Origin:</strong> {artwork.place_of_origin || "Unknown"}</p>
      <p><strong>Medium:</strong> {artwork.medium_display}</p>
      <p><strong>On View:</strong> {artwork.is_on_view ? "Yes" : "No"}</p>

      {imageUrl && <img src={imageUrl} alt={artwork.title} width="100%" />}
    </ArtworkPreviewDiv>
  );
}
