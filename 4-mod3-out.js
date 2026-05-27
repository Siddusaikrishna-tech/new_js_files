//every file in a JS is a module
const names=require('./mod1-names'); //importing the names module
const func=require('./mod2-utils');
// console.log(names);
func('rahul');
func(names.name1);
func(names.name2);
