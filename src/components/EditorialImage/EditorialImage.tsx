'use client';
import {useState} from 'react';
export default function EditorialImage({src,fallback,alt,className}:{src:string;fallback:string;alt:string;className:string}) {
 const [url,setUrl]=useState(src);
 return <img src={url} alt={alt} className={className} loading="lazy" decoding="async" onError={()=>{if(url!==fallback)setUrl(fallback);}}/>;
}
