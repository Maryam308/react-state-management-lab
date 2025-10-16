import React, { useState } from "react";
import "./App.css";

const App = () => {
  //Create a new state variable named team and set the initial state to an empty array [].
  const [team, setTeam] = useState([]);

  //Create a new state variable named money and set the initial state to 100.
  const [money, setMoney] = useState(100);

  //Create a new state variable named zombieFighters and set the initial state to the following array of objects:
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: "Survivor",
      price: 12,
      strength: 6,
      agility: 4,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png",
    },
    {
      id: 2,
      name: "Scavenger",
      price: 10,
      strength: 5,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png",
    },
    {
      id: 3,
      name: "Shadow",
      price: 18,
      strength: 7,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png",
    },
    {
      id: 4,
      name: "Tracker",
      price: 14,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png",
    },
    {
      id: 5,
      name: "Sharpshooter",
      price: 20,
      strength: 6,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png",
    },
    {
      id: 6,
      name: "Medic",
      price: 15,
      strength: 5,
      agility: 7,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png",
    },
    {
      id: 7,
      name: "Engineer",
      price: 16,
      strength: 6,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png",
    },
    {
      id: 8,
      name: "Brawler",
      price: 11,
      strength: 8,
      agility: 3,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png",
    },
    {
      id: 9,
      name: "Infiltrator",
      price: 17,
      strength: 5,
      agility: 9,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png",
    },
    {
      id: 10,
      name: "Leader",
      price: 22,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png",
    },
  ]);

  const handleRemoveFighter = (fighter) => {
    setZombieFighters((currentZombieFighters) => [
      ...currentZombieFighters,
      fighter,
    ]);

    setTeam((currentTeam) =>
      currentTeam.filter((zombieFighter) => zombieFighter.id !== fighter.id)
    );

    setMoney((currentMoney) => currentMoney + fighter.price);
  };

  const handleAddFighter = (fighter) => {
    if (fighter.price > money) {
      console.log("Not enough money");
      return;
    }
    setTeam((currentTeam) => [...currentTeam, fighter]);
    setZombieFighters((currentZombieFighters) =>
      currentZombieFighters.filter(
        (zombieFighter) => zombieFighter.id !== fighter.id
      )
    );
    setMoney((currentMoney) => currentMoney - fighter.price);
  };

  const totalStrength = team.reduce(
    (sum, fighter) => sum + fighter.strength,
    0
  );

  const totalAgility = team.reduce((sum, fighter) => sum + fighter.agility, 0);

  return (
    <div>
      <h1>Zombie Fighters</h1>
      <h2>Money: {money}</h2>
      <h2>Available Fighters</h2>
      <h2>Total Team Strength: {totalStrength}</h2>
      <h2>Total Team Agility: {totalAgility}</h2>
      <ul>
        {team.length === 0
          ? "Pick some team members!"
          : team.map((fighter) => (
              <li key={fighter.id}>
                <img src={fighter.img} alt={fighter.name} />
                <h3>{fighter.name}</h3>
                <p>Price: {fighter.price}</p>
                <p>Strength: {fighter.strength}</p>
                <p>Agility: {fighter.agility}</p>
                <button onClick={() => handleRemoveFighter(fighter)}>
                  Remove
                </button>
              </li>
            ))}
      </ul>
      <ul>
        {zombieFighters.map((fighter) => (
          <li key={fighter.id}>
            <img src={fighter.img} alt={fighter.name} />
            <h3>{fighter.name}</h3>
            <p>Price: {fighter.price}</p>
            <p>Strength: {fighter.strength}</p>
            <p>Agility: {fighter.agility}</p>
            <button onClick={() => handleAddFighter(fighter)}>Add</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
