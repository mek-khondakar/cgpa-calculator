export const gradeScale=[['A+',4],['A',3.75],['A−',3.5],['B+',3.25],['B',3],['B−',2.75],['C+',2.5],['C',2.25],['D',2],['F',0]];
export function validCourse(c){return typeof c.name==='string'&&!!c.name.trim()&&Number.isFinite(c.credits)&&c.credits>0&&c.credits<=30&&Number.isFinite(c.grade)&&c.grade>=0&&c.grade<=4;}
export function calculate(courses){let credits=0,points=0;for(const c of courses){if(validCourse(c)){credits+=c.credits;points+=c.credits*c.grade;}}return {credits,points,gpa:credits?points/credits:null};}
export function cumulative(semesters,draft=[]){return calculate([...semesters.flatMap(x=>x.courses),...draft]);}
