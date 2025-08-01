import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  return (
    <div >
<div class="flex items-center justify-center">
  <img src="./image.jpg" class="w-12 h-12 rounded-full object-cover"
/>
  <div>
     <strong class="block text-lg">Andrew Alfred</strong>
    <span class="text-sm text-gray-500">Technical advisor</span>
  </div>
</div>


<p>
  Today I spent most of the day researching ways to ...
  <span class="inline-flex items-baseline">
    <img src="./image.jpg" class="mx-1 size-5 self-center rounded-full" />
    <span>Kramer</span>
  </span>
  keeps telling me there is no way to make it work, that ...
</p>


      <div class="p-6 h-48 bg-blue-200 space-y-4">
  <div class="flow-root">
    <div class="float-left ">
      Hey! How are you?
    </div>
  </div>
  <div class="flow-root">
    <div class="float-right ">
      I'm good, thanks! What about you?
    </div>
  </div>
  <div class="flow-root">
    <div class="float-left ">
      Doing great, just working on my project.
    </div>
  </div>
</div>


<div class="grid grid-cols-3 grid-rows-3 gap-4">
  <div class="bg-red-100 p-4 rounded-full"></div>
  <div class="bg-red-100 p-4 rounded-lg"></div>
  <div class="bg-red-100 p-4 rounded-md"></div>
  <div class="bg-red-100 p-4 rounded-lg"></div>
  <div class="bg-red-100 p-4 rounded-xl"></div>
  <div class="bg-red-100 p-4 rounded-lg"></div>
  <div class="bg-red-100 p-4 rounded-lg"></div>
  <div class="bg-red-100 p-4 rounded-lg"></div>
</div>



<span class="inline-grid grid-cols-3 gap-4">
  <span class="bg-green-100 p-4 rounded-full">01</span>
  <span class="bg-green-100 p-4 rounded-full">02</span>
  <span class="bg-green-100 p-4 rounded-full">03</span>
  <span class="bg-green-100 p-4 rounded-full">04</span>
  <span class="bg-green-100 p-4 rounded-full">05</span>
  <span class="bg-green-100 p-4 rounded-full">06</span>

</span>
<span class="inline-grid grid-cols-3 gap-4">
  <span class="bg-red-100 p-4 rounded-full">01</span>
  <span class="bg-red-100 p-4 rounded-full">02</span>
  <span class="bg-red-100 p-4 rounded-full">03</span>
  <span class="bg-red-100 p-4 rounded-full">04</span>
  <span class="bg-red-100 p-4 rounded-full">05</span>
  <span class="bg-red-100 p-4 rounded-full">06</span>
</span>


<div class="flex ...">
  <div class="flex-1 bg-orange-100 p-4 rounded-full">01</div>
  <div class="contents">
    <div class="flex-1 bg-orange-100 p-4 rounded-full">02</div>
    <div class="flex-1 bg-orange-100 p-4 rounded-full">03</div>
  </div>
  <div class="flex-1 bg-orange-100 p-4 rounded-full">04</div>
</div>


<div class="table w-full border border-gray-300">
  <div class="table-header-group bg-gray-200">
    <div class="table-row">
      <div class="table-cell text-left font-bold p-2">Song</div>
      <div class="table-cell text-left font-bold p-2">Artist</div>
      <div class="table-cell text-left font-bold p-2">Year</div>
    </div>
  </div>
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell p-2">The Sliding Mr. Bones</div>
      <div class="table-cell p-2">Malcolm Lockyer</div>
      <div class="table-cell p-2">1961</div>
    </div>
    <div class="table-row">
      <div class="table-cell p-2">Witchy Woman</div>
      <div class="table-cell p-2">The Eagles</div>
      <div class="table-cell p-2">1972</div>
    </div>
    <div class="table-row">
      <div class="table-cell p-2">Shining Star</div>
      <div class="table-cell p-2">Earth, Wind, and Fire</div>
      <div class="table-cell p-2">1975</div>
    </div>
  </div>
</div>

<div class="flex items-center justify-center gap-6 bg-gray-100 p-6 rounded-lg shadow-md">
  <div class="hidden md:block text-white bg-red-500 px-4 py-2 rounded">01</div>
  <div class="text-white bg-blue-500 px-4 py-2 rounded">02</div>
  <div class="text-white bg-green-500 px-4 py-2 rounded">03</div>
</div>




      <p>
  When controlling the flow of text, using the CSS property <span class="inline w-30 h-8 bg-blue-200">display: inline</span> will cause the
  text inside the element to wrap normally.
</p>
<p>
  While using the property <span class="inline-block w-30 h-8 bg-blue-200">display: inline-block</span> will wrap the element to prevent the
  text inside from extending beyond its parent.
</p>
<p>
  Lastly, using the property <span class="block bg-blue-200">display: block</span> will put the element on its own line and fill its
  parent.
</p>



    </div>    
  );
}

export default App
