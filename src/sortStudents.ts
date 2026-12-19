
export interface Student {
  name: string,
  surname: string,
  age: number,
  married: boolean,
  grades: number[],
}

export enum SortType {
  Name,
  Surname,
  Age,
  Married,
  AverageGrade,
}

export type SortOrder = 'asc' | 'desc';

function getAverageGrade(student: Student): number {
  return student.grades.reduce((sum, grade) => sum + grade, 0)
    / student.grades.length;
}

export function sortStudents(
  students: Student[],
  sortBy: SortType,
  order: SortOrder,
): Student[] {
  const sortedStudents = [...students];

  sortedStudents.sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case SortType.Name:
      case SortType.Surname:
        {
          const field = sortBy === SortType.Name ? 'name' : 'surname';

          comparison = a[field].localeCompare(b[field]);
        }
        break;
      case SortType.Age:
        comparison = a.age - b.age;
        break;
      case SortType.Married:
        comparison = Number(a.married) - Number(b.married);
        break;
      case SortType.AverageGrade:
        comparison = getAverageGrade(a) - getAverageGrade(b);
        break;
      default:
        comparison = 0;
    }

    if (order === 'desc') {
      return -comparison;
    }

    return comparison;
  });

  return sortedStudents;
}
