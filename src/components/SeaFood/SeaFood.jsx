import React from 'react'
import Banner from '../Banner/Banner';
import CategoryPage from '../CategoryPage/CategoryPage';
import BgSeaFood from '../../assets/img/seafood-banner.jpg'

const SeaFood = () => {
  return (
    <div>
      <CategoryPage title="Meat & SeaFood" bgImage={BgSeaFood} categories={['Meat','SeaFood']} />
    </div>
  )
}

export default SeaFood;
