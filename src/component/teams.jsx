import React from 'react'

const teams = () => {
  return (
    <>
        <h1 class="text-center text-3xl pb-4 text-">Teams</h1>
        <div class="grid grid-cols-4 gap-4">
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Cricket Teams</div>
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Football Teams</div>
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Hockey Teams</div>
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Kabadi Teams</div>
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Chess Teams</div>
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Carrom Teams</div>
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Basketball Teams</div>
            <div class="border-2 rounded-2xl px-6 py-3 bg-amber-200">Volleyball Teams</div>
        </div>
        <button class="border-2 mt-3 rounded-3xl bg-red-500 text-white xl:ms-140 sm:ms-80 px-4 py-2" >Join Now</button>
    </>
  )
}

export default teams
