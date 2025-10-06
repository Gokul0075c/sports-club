import React from 'react'

const navbar = () => {
  return (
    <nav class="sticky top-0 z-50 block w-full max-w-screen-xxl  px-4 py-2 mx-auto bg-green-500 shadow-md lg:px-8 lg:py-3 mt-0">
  <div class="container flex flex-wrap items-center justify-between mx-auto text-slate-800">
    <a href="#" class="mr-4 block cursor-pointer py-1.5 text-base text-slate-800 font-semibold">
      Sports Club
    </a>
 
    <div class="hidden lg:block">
      <ul class="flex flex-col gap-2 mt-2 mb-4 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
        <li class="flex items-center p-1 text-sm gap-x-2 text-slate-600">
          <a href="#" class="flex items-center">
            Home
          </a>
        </li>
        <li class="flex items-center p-1 text-sm gap-x-2 text-slate-600">
          <a href="#" class="flex items-center">
            Teams
          </a>
        </li>
        <li class="flex items-center p-1 text-sm gap-x-2 text-slate-600">
          <a href="#" class="flex items-center">
            Contact
          </a>
        </li>
        <li class="flex items-center p-1 text-sm gap-x-2 text-white">
          <button class="border-2 rounded-2xl px-2 py-1">
            <a href="#" class="flex items-center">
            Join Now
            </a>
          </button>
        </li>
      </ul>
    </div>
  </div>
</nav>
  )
}

export default navbar
