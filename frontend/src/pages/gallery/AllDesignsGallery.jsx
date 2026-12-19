import FashionGalleryLayout from "../../components/FashionGalleryLayout";
import { FaPalette } from "react-icons/fa";

const AllDesignsGallery = () => (
  <FashionGalleryLayout
    title="Our"
    highlight="Designs"
    badge="Akberet Collection"
    icon={<FaPalette />}
  />
);

export default AllDesignsGallery;
