import React from 'react'

const SelectCategory = (select) => {
  return (
    <select defaultValue={select}>
    <option value="all">All Categories</option>
    <option value="electronics">Electronics</option>
              
</select>
  )
}

export default SelectCategory