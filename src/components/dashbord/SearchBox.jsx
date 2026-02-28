import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { searchProducts } from '../../redux/ProductSlice'

function SearchBox() {
  const [search, setSearch] = useState('')
  const dispatch = useDispatch()

  const handleChange = (e) => {
    const value = e.target.value
    setSearch(value)
    dispatch(searchProducts(value)) // live search on typing
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(searchProducts(search)) // trigger search when pressing Enter
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='flex gap-x-2 items-center border rounded w-10/12 mx-auto sm:w-6/12 border-gray-200'
    >
      <FaSearch className='ml-3 text-2xl' />
      <input
        value={search}
        onChange={handleChange}
        type='text'
        placeholder='Search here...'
        className='outline-none w-10/12 py-2'
      />
    </form>
  )
}

export default SearchBox
