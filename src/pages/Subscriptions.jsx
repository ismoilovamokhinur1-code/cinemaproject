import React from 'react';
import { Comments, FooterSide, Header_Article, Table } from "../components";
import { HeaderBacground } from '../components/Header/HeaderBacground';

export const Subscriptions = () => {
  return (
    <>
     <div className="container bg-[#141414] h-full relative bottom-[280px] w-[1250px]">
<div className='top-16 relative'>
      <Header_Article/>

</div>
<div className='top-28 relative'>
      <Table/>

</div>
     <div className='relative top-60 right-10'>
       <HeaderBacground/>

       <div className='relative top-10 right-5'>
      <FooterSide/>

       </div>

     </div>

    </div>
    </>
  )
}
