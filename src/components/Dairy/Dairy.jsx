import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage';
import BgDairy from '../../assets/img/dairy-banner.jpg'

const Dairy = ({title,bgImage}) => {
  return (
    <div>
      <CategoryPage title="Dairy & Eggs" bgImage={BgDairy} categories={['Dairy']} />
    </div>
  )
}

export default Dairy;
