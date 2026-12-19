import Signing from "./Signing";
export const metadata={title:"Review NDA | BBF-1256-47526 | FLLM",robots:{index:false,follow:false}};
export default async function Page({searchParams}:{searchParams:Promise<{lang?:string}>}){
  return <Signing es={(await searchParams).lang==="es"}/>;
}
