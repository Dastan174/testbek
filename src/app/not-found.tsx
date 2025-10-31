import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <Image
      src="https://syhzhuelbxgnhopnwjgc.supabase.co/storage/v1/object/public/media/blog/404_page_cover.jpg"
      alt="error404"
      fill
    />
  );
};

export default page;
