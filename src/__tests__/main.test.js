import main from '../js'

test('testing correct person name and type', () => {
    const character = new Character('Nicer', 'Bowman');
    expect(character.name).toBe('Nicer');
    expect(character.type).toBe('Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
    expect(character.attack).toBe(0);
    expect(character.defence).toBe(0);
});

test('testing incorrect name person', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Значение должно быть строкой и быть длиной от 2 до 10 символов');
});

test('testing incorrect name person', () => {
    expect(() => new Character('SuperPuper2000', 'Bowman')).toThrow('Значение должно быть строкой и быть длиной от 2 до 10 символов');
});

test('testing incorrect type', () => {
    expect(() => new Character('Nicer', 'Dark Knight')).toThrow('Недопустимый тип персонажа');
});

test('testing incorrect type', () => {
    expect(() => new Character(12345, 'Magician')).toThrow('Значение должно быть строкой и быть длиной от 2 до 10 символов');
});