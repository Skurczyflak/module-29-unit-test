const fullName = require('../formatFullname.js');
const expect = require('chai').expect;

it('should return string <firstName> <lastName> with first letters uppercase', () => {
    expect(fullName('john doe')).to.equal('John Doe');
    expect(fullName('jOHn dOE')).to.equal('John Doe');
    expect(fullName('amanda doe')).to.equal('Amanda Doe');
    expect(fullName('JOHN DOE')).to.equal('John Doe');
    expect(fullName('JOHN doE')).to.equal('John Doe');
})

it('should return error if "fullName" arg is not a string', () => {
    expect(fullName(undefined)).to.equal('Error');
    expect(fullName(12)).to.equal('Error');
    expect(fullName({})).to.equal('Error');
    expect(fullName([])).to.equal('Error');
    expect(fullName(function() {})).to.equal('Error');
})

it('should return error if "fullName" arg is empty', () => {
    expect(fullName('')).to.equal('Error');
});

it('should return error if "fullName" arg has no space', () => {
    expect(fullName('JohnDoe')).to.equal("Error");
});

it('should return error if "fullName" arg has has less than 2 words or more than 2', () => {
    expect(fullName('John')).to.equal("Error");
    expect(fullName('John Doe Test')).to.equal("Error");
});