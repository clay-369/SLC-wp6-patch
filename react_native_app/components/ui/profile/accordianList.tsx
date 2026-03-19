import React from "react"
import AccordianItem from "./accordianItem"

export default function AccordianList({ items }: { items: any }) {
  return (
    <>
      {items.map((item, index) => (
        <AccordianItem key={index} title={item.title}>
          {item.body}
        </AccordianItem>
      ))}
    </>
  )
}
