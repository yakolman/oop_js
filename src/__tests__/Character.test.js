import Character from "../js/Character";
import Bowman from "../js/Bowman";
import Daemon from "../js/Daemon";
import Magician from "../js/Magician";
import Swordsman from "../js/Swordsman";
import Undead from "../js/Undead";
import Zombie from "../js/Zombie";

test('testing correct person name and type', () => {
    const character = new Character('Nicer', 'Bowman');
    expect(character.name).toBe('Nicer');
    expect(character.type).toBe('Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
    expect(character.attack).toBe(0);
    expect(character.defence).toBe(0);
});

test('testing incorrect name person (short name)', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Значение должно быть строкой и быть длиной от 2 до 10 символов');
});

test('testing incorrect name person (long name)', () => {
    expect(() => new Character('SuperPuper2000', 'Bowman')).toThrow('Значение должно быть строкой и быть длиной от 2 до 10 символов');
});

test('testing incorrect type', () => {
    expect(() => new Character('Nicer', 'Dark Knight')).toThrow('Недопустимый тип персонажа');
});

test('testing incorrect name (numbers)', () => {
    expect(() => new Character(12345, 'Magician')).toThrow('Значение должно быть строкой и быть длиной от 2 до 10 символов');
});

test('testing create Bowman', () => {
    const character = new Bowman ('Nicer')
    expect(character.attack).toBe(25);
    expect(character.defence).toBe(25);  
});

test('testing create Daemon', () => {
    const character = new Daemon ('Nicer')
    expect(character.attack).toBe(10);
    expect(character.defence).toBe(40);  
});

test('testing create Magician', () => {
    const character = new Magician ('Nicer')
    expect(character.attack).toBe(10);
    expect(character.defence).toBe(40);  
});

test('testing create Swordsman', () => {
    const character = new Swordsman ('Nicer')
    expect(character.attack).toBe(40);
    expect(character.defence).toBe(10);  
});

test('testing create Undead', () => {
    const character = new Undead ('Nicer')
    expect(character.attack).toBe(25);
    expect(character.defence).toBe(25);  
});

test('testing create Zombie', () => {
    const character = new Zombie ('Nicer')
    expect(character.attack).toBe(40);
    expect(character.defence).toBe(10);  
});

test ('testing method levelUp', () => {
    const character = new Bowman ('Nicer')
    character.health = 70;
    character.levelUp()
    expect(character.level).toBe(2);
    expect(character.health).toBe(100);
    expect(character.attack).toBe(30); 
    expect(character.defence).toBe(30); 
});

test ('testing method levelUp when health = 0', () => {
    const character = new Bowman ('Nicer')
    character.health = 0;
    expect(() => character.levelUp()).toThrow('Нельзя повысить левел умершего')
});

test ('testing damage', () => {
    const character = new Bowman ('Nicer')
    character.damage(20);
    expect(character.health).toBe(85);
});

test ('testing critical damage', () => {
    const character = new Bowman ('Nicer')
    character.damage(220);
    expect(character.health).toBe(0);
});
