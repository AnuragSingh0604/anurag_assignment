import React, { useState } from 'react';
import AllProducts from '../components/AllProducts.jsx';
import Navbar from '../components/Navbar.jsx';

const Home = () => {
  const [search, setSearch] = useState("");

  return (
    <div>
      <Navbar onSearch={setSearch} />
      <AllProducts search={search} />
    </div>
  );
};

export default Home;
