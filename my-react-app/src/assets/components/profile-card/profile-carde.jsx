import img from '../../img/wallpaperflare.com_wallpaper.jpg';

export default function Profile() {
  return (
    <>
      <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "20px",
        padding: "20px",
        border: "2px solid #000",
        borderRadius: "10px",
        maxWidth: "500px",
        margin: "0 auto"
      }}>
        <h1>Rajoelimahefa Leong Hune Jhon</h1>
        <img
          src={img}
          alt="Rajoelimahefa Leong Hune Jhon"
          style={{ width: "150px", height: "150px", borderRadius: "50%" }}
        />
      </div>


    </>
  );
}