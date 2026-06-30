import { useState } from 'react';
import Header1 from './components/Header1';
import Header2 from './components/Header2';
import DataSiswa from './components/DataSiswa';
import Button from './components/Button';
import ChictChat from './components/ChitChat';
import './App.css'
import WidthSpace from './components/WidthSpace';
import Colors from './components/Colors';
import Fonts from './components/Fonts';
import Button1 from './components/Button1';
import ResponsiveDesign from './components/ResponsiveDesign';
import DarkMode from './components/DarkMode';
import Card from './components/Card';
import FizzBuzz from './components/FizzBuzz';

function App() {
  return (
    <div>
      {/*<h1 className="text-3xl font-bold text-blue-500">
        Tailwind v4 jalan
      </h1>
      <h1 className="text-red-500 text-5xl">
        TEST TAILWIND
      </h1>*/}
      <Header2 name="Excello" />
      <DataSiswa />
      <Button />
      <ChictChat />
      <WidthSpace />
      <Colors />
      <Fonts />
      <Button1 />
      <ResponsiveDesign />
      <DarkMode />
      <Card />
      <FizzBuzz latihan="Fizzbuzz1" />
    </div>
  )
}

export default App;
