import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL(
        "https://thegioimaychu.vn/blog/wp-content/uploads/2023/07/TheGioiMayChu-Tensorflow.jpg"
      ),
      new URL(
        "https://interdata.vn/blog/wp-content/uploads/2025/01/Cac-the-HTML-co-ban-nhat-dinh-phai-biet.webp"
      ),
      new URL(
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vx4ewmjSkViCDEdFCJOvpJnT_MtnN1Yhi1cXr6DKoFNT4t6ljQi88YISnW9ifpCvYR8&usqp=CAU"
      ),
      new URL("https://img-c.udemycdn.com/course/750x422/5529002_338f_2.jpg"),
      new URL("https://caodang.fpt.edu.vn/wp-content/uploads/xsd.jpg"),
      new URL(
        "https://www.shutterstock.com/image-vector/music-icons-concept-player-melody-600nw-2476927275.jpg"
      ),
      new URL(
        "https://media-blog.jobsgo.vn/blog/wp-content/uploads/2025/08/ui-ux-la-gi-image-1.jpg"
      ),
      new URL(
        "https://img.freepik.com/free-photo/top-view-cropped-hands-senior-cook-unrecognizable-cutting-carrot-cooking-vegetable-stew_1098-20510.jpg?semt=ais_hybrid&w=740&q=80"
      ),
      new URL(
        "https://www.lawlat.in/files/medialibrary/ff943209e2d0b7b1166a080e697478f3.jpg"
      ),
      new URL(
        "https://images.everydayhealth.com/images/healthy-living/fitness/everything-you-need-know-about-fitness-1440x810.jpg?sfvrsn=2fee0a3b_5"
      ),
      new URL(
        "https://jennarainey.com/wp-content/uploads/2024/02/best-watercolor-tutorials-for-beginners-1-scaled.jpg"
      ),
    ],
  },
};

export default nextConfig;
