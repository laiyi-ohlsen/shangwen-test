import './App.css';
import { useState } from "react";
import html2canvas from "html2canvas";

// 3 sets of 15 images each (pets, flowers, food)
const categories = {
  pets: [
    { id: 'pet-0', url: 'https://cdn.pixabay.com/photo/2020/08/21/16/05/squirrel-5506514_1280.jpg', title: 'Pet 1' },
    { id: 'pet-1', url: 'https://cdn.pixabay.com/photo/2017/07/31/18/54/baby-2560005_1280.jpg', title: 'Pet 2' },
    { id: 'pet-2', url: 'https://cdn.pixabay.com/photo/2016/10/26/22/00/hamster-1772742_1280.jpg', title: 'Pet 3' },
    { id: 'pet-3', url: 'https://cdn.pixabay.com/photo/2017/09/25/13/12/dog-2785074_1280.jpg', title: 'Pet 4' },
    { id: 'pet-4', url: 'https://cdn.pixabay.com/photo/2015/11/07/12/39/chihuahua-1031827_1280.jpg', title: 'Pet 5' },
    { id: 'pet-5', url: 'https://cdn.pixabay.com/photo/2021/12/29/18/56/animal-6902532_1280.jpg', title: 'Pet 6' },
    { id: 'pet-6', url: 'https://cdn.pixabay.com/photo/2019/08/07/14/11/dog-4390885_1280.jpg', title: 'Pet 7' },
    { id: 'pet-7', url: 'https://cdn.pixabay.com/photo/2022/12/02/05/27/siberian-husky-7630275_1280.jpg', title: 'Pet 8' },
    { id: 'pet-8', url: 'https://cdn.pixabay.com/photo/2016/12/05/11/39/fox-1883658_1280.jpg', title: 'Pet 9' },
    { id: 'pet-9', url: 'https://cdn.pixabay.com/photo/2017/07/31/21/38/white-2561331_1280.jpg', title: 'Pet 10' },
    { id: 'pet-10', url: 'https://cdn.pixabay.com/photo/2020/11/26/20/20/barn-owl-5780100_1280.jpg', title: 'Pet 11' },
    { id: 'pet-11', url: 'https://cdn.pixabay.com/photo/2016/04/21/12/41/australia-1343299_1280.jpg', title: 'Pet 12' },
    { id: 'pet-12', url: 'https://cdn.pixabay.com/photo/2023/12/15/21/47/cat-8451431_1280.jpg', title: 'Pet 13' },
    { id: 'pet-13', url: 'https://cdn.pixabay.com/photo/2023/06/29/12/28/cats-8096304_1280.jpg', title: 'Pet 14' },
    { id: 'pet-14', url: 'https://cdn.pixabay.com/photo/2016/11/23/14/57/cat-1853372_1280.jpg', title: 'Pet 15' },
  ],

  flowers: [
    { id: 'flower-0', url: 'https://cdn.pixabay.com/photo/2023/11/06/09/43/lotus-8369252_1280.jpg', title: 'Flower 1' },
    { id: 'flower-1', url: 'https://cdn.pixabay.com/photo/2018/04/02/09/00/flower-3283322_1280.jpg', title: 'Flower 2' },
    { id: 'flower-2', url: 'https://cdn.pixabay.com/photo/2023/07/20/19/42/flower-8140215_1280.jpg', title: 'Flower 3' },
    { id: 'flower-3', url: 'https://cdn.pixabay.com/photo/2022/02/17/07/54/white-flower-7018157_1280.jpg', title: 'Flower 4' },
    { id: 'flower-4', url: 'https://cdn.pixabay.com/photo/2023/06/28/12/43/flower-8094368_1280.jpg', title: 'Flower 5' },
    { id: 'flower-5', url: 'https://cdn.pixabay.com/photo/2023/03/20/17/02/hydrangea-7865503_1280.jpg', title: 'Flower 6' },
    { id: 'flower-6', url: 'https://cdn.pixabay.com/photo/2016/08/28/23/01/dahlia-1627145_1280.jpg', title: 'Flower 7' },
    { id: 'flower-7', url: 'https://cdn.pixabay.com/photo/2016/05/02/22/16/apple-blossom-1368187_1280.jpg', title: 'Flower 8' },
    { id: 'flower-8', url: 'https://cdn.pixabay.com/photo/2017/06/18/21/37/rose-2417334_1280.jpg', title: 'Flower 9' },
    { id: 'flower-9', url: 'https://cdn.pixabay.com/photo/2023/06/14/20/29/flower-8063961_1280.jpg', title: 'Flower 10' },
    { id: 'flower-10', url: 'https://cdn.pixabay.com/photo/2023/09/17/11/08/dahlias-8258327_1280.jpg', title: 'Flower 11' },
    { id: 'flower-11', url: 'https://cdn.pixabay.com/photo/2016/07/23/00/12/sunflower-1536088_1280.jpg', title: 'Flower 12' },
    { id: 'flower-12', url: 'https://cdn.pixabay.com/photo/2017/06/06/19/18/rose-2378156_1280.jpg', title: 'Flower 13' },
    { id: 'flower-13', url: 'https://cdn.pixabay.com/photo/2021/04/01/14/50/lily-6142496_1280.jpg', title: 'Flower 14' },
    { id: 'flower-14', url: 'https://cdn.pixabay.com/photo/2018/04/21/20/23/tulips-3339416_1280.jpg', title: 'Flower 15' },
  ],

  food: [
    { id: 'food-0', url: 'https://cdn.pixabay.com/photo/2017/08/30/11/39/glass-2696759_1280.jpg', title: 'Food 1' },
    { id: 'food-1', url: 'https://cdn.pixabay.com/photo/2017/01/11/11/33/cake-1971552_1280.jpg', title: 'Food 2' },
    { id: 'food-2', url: 'https://cdn.pixabay.com/photo/2018/08/29/19/01/fig-3640553_1280.jpg', title: 'Food 3' },
    { id: 'food-3', url: 'https://cdn.pixabay.com/photo/2018/10/14/18/29/meatloaf-3747129_1280.jpg', title: 'Food 1' },
    { id: 'food-4', url: 'https://cdn.pixabay.com/photo/2023/05/31/11/15/fish-8031138_1280.jpg', title: 'Food 2' },
    { id: 'food-5', url: 'https://cdn.pixabay.com/photo/2020/02/29/15/20/cake-4890393_1280.jpg', title: 'Food 3' },
    { id: 'food-6', url: 'https://cdn.pixabay.com/photo/2017/01/06/16/46/sushi-1958247_1280.jpg', title: 'Food 1' },
    { id: 'food-7', url: 'https://cdn.pixabay.com/photo/2017/01/09/20/23/pasta-salad-1967501_1280.jpg', title: 'Food 2' },
    { id: 'food-8', url: 'https://cdn.pixabay.com/photo/2018/07/18/19/12/pasta-3547078_1280.jpg', title: 'Food 3' },
    { id: 'food-9', url: 'https://cdn.pixabay.com/photo/2017/08/31/09/20/cake-baker-2699914_1280.jpg', title: 'Food 1' },
    { id: 'food-10', url: 'https://cdn.pixabay.com/photo/2017/09/14/14/33/cupcake-2749204_1280.jpg', title: 'Food 2' },
    { id: 'food-11', url: 'https://cdn.pixabay.com/photo/2017/10/30/17/44/eclairs-2903027_1280.jpg', title: 'Food 3' },
    { id: 'food-12', url: 'https://cdn.pixabay.com/photo/2018/07/25/17/35/ramen-3561894_1280.jpg', title: 'Food 1' },
    { id: 'food-13', url: 'https://cdn.pixabay.com/photo/2019/11/07/13/05/waffle-4608845_1280.jpg', title: 'Food 2' },
    { id: 'food-14', url: 'https://cdn.pixabay.com/photo/2016/10/13/11/44/chocolates-1737503_1280.jpg', title: 'Food 3' },
  ],
};

export default function Gallery() {
  const [currentCategory, setCurrentCategory] = useState("pets");
  const [clickedImages, setClickedImages] = useState([]);
  const [draggedImage, setDraggedImage] = useState(null);
  const [images, setImages] = useState(categories);

  // handle click glow + add to box
  const handleClick = (img) => {
    if (!clickedImages.find(i => i.id === img.id)) {
      setClickedImages([...clickedImages, img]);
    }
  };

  // drag start
  const handleDragStart = (img) => setDraggedImage(img);

  // allow drop
  const allowDrop = (e) => e.preventDefault();

  // drop to box
  const handleDropToBox = (e) => {
    e.preventDefault();
    if (draggedImage && !clickedImages.find(i => i.id === draggedImage.id)) {
      setClickedImages([...clickedImages, draggedImage]);
    }
    setDraggedImage(null);
  };

  
  // Swap the positions of two images within the same category (box)
const handleDropSwap = (targetId) => {
  if (!draggedImage || draggedImage.id === targetId) return; // Prevent self-swap

  // Copy the current list of images for this category
  const currentList = [...images[currentCategory]];

  // Find the indexes of the dragged and target images
  const draggedIndex = currentList.findIndex(i => i.id === draggedImage.id);
  const targetIndex = currentList.findIndex(i => i.id === targetId);

  if (draggedIndex === -1 || targetIndex === -1) return; // Safety check

  // Swap positions of the two images
  const temp = currentList[draggedIndex];
  currentList[draggedIndex] = currentList[targetIndex];
  currentList[targetIndex] = temp;

  // Update the state
  setImages({ ...images, [currentCategory]: currentList });

  // Clear drag state
  setDraggedImage(null);
};


// ===== Swap Inside Box =====
  const handleBoxSwap = (targetId) => {
    if (!draggedImage || draggedImage.id === targetId) return;

    const newBoxImages = [...clickedImages];
    const draggedIndex = newBoxImages.findIndex((i) => i.id === draggedImage.id);
    const targetIndex = newBoxImages.findIndex((i) => i.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    [newBoxImages[draggedIndex], newBoxImages[targetIndex]] = [
      newBoxImages[targetIndex],
      newBoxImages[draggedIndex],
    ];

    setClickedImages(newBoxImages);
    setDraggedImage(null);
  };



  // upload new images to the box
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file, index) => ({
      id: Date.now() + index,
      url: URL.createObjectURL(file),
      title: file.name,
    }));
    setClickedImages([...clickedImages, ...newImages]);
  };

  // remove image from the box
  const removeImage = (id) => {
    setClickedImages(clickedImages.filter(img => img.id !== id));
  };

  // download the box as an image
  const handleDownload = async () => {
    const box = document.querySelector(".my-box");
    const canvas = await html2canvas(box, { useCORS: true });
    const link = document.createElement("a");
    link.download = "my-beautiful-box.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="container">
      <h1 className="title">🌷 Fill Your Box with Beautiful Things 🌸</h1>

       {/* Navigation bar for categories */}
      <div className="nav">
        {["pets", "flowers", "food"].map(cat => (
          <button
            key={cat}
            className={currentCategory === cat ? "active" : ""}
            onClick={() => setCurrentCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Image gallery grid */}
      <div className="gallery">
        {images[currentCategory].map((img) => (
          <div
            key={img.id}
            draggable
            onDragStart={() => handleDragStart(img)}
            onDragOver={allowDrop}
            onDrop={() => handleDropSwap(img.id)}
            onClick={() => handleClick(img)}
            className={`image-wrapper ${
              clickedImages.find(i => i.id === img.id) ? "clicked" : ""
            }`}
          >
            <img src={img.url} alt={img.title} className="gallery-img" />
          </div>
        ))}
      </div>

      {/* Drop box area */}
<h2 className="box-title">My Box 🎁</h2>
<div className="my-box" onDragOver={allowDrop} onDrop={handleDropToBox}>
  {clickedImages.length === 0 ? (
    <p className="empty-box">Drag, click, or upload images to add them here ✨</p>
  ) : (
    clickedImages.map((img) => (
      <div
        key={img.id}
        className="box-item"
        draggable
        onDragStart={() => setDraggedImage(img)}
        onDragOver={allowDrop}
        onDrop={() => handleBoxSwap(img.id)}
      >
        <img src={img.url} alt={img.title} className="box-img" />
        <button className="remove-btn" onClick={() => removeImage(img.id)}>❌</button>
      </div>
    ))
  )}
</div>

     

      

      {/* Upload button  */}
      <div className="upload-section">
        <label className="upload-label">
          📤 Upload Image
          <input type="file" multiple onChange={handleUpload} hidden />
        </label>
      </div>

      {/* Download button */}
      <button className="download-btn" onClick={handleDownload}>
        📸 Save My Box
      </button>
    </div>
  );
}
