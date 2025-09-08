'use client'

import Image from "next/image";

// import Link from "next/link";
// import { useRouter } from "next/router";

export default function Home() {
  // const router = useRouter()
  // const handlelogin = ()=>{
  //   router.push('/login')
  // }
  return (
<div className="text-2xl">
<Image src={'/assets/banner.jpg'} width={20} height={20}  alt="iamge"/>
</div>
  );
}
