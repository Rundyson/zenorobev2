import React from 'react';

const CardItem = ({ item }) => {
  return (
    <div className="new-arrival-card px-4">
      <div className="mb-4 relative group">
        <p className="absolute left-3 top-3 bg-primary px-4 py-1 rounded-full text-[10px] font-bold z-20 group-hover:opacity-0 transition-opacity">
          NEW
        </p>

        <img
          src={`/img/${item.img1}`}
          alt={item.title}
          className="transition-opacity group-hover:opacity-0"
        />

       
        <img
          src={`/img/${item.img2}`}
          alt={item.title}
          className="transition-opacity absolute left-0 top-0 opacity-0 group-hover:opacity-100"
        />
      </div>

      <div className="text-center space-y-4">
        <h5>{item.title}</h5>
      </div>
    </div>
  );
};

export default CardItem;
