
export interface Student {
  // describe Student interface
  name: string,
  surname: string,
  age: number,
  married: boolean,
  grades: number[],
}

export enum SortType {
  // describe SortType enum
  Name,
  Surname,
  Age,
  Married,
  AverageGrade,
}

// create SortOrder type
export type SortOrder = 'asc' | 'desc';

export function sortStudents(
  students: Student[],
  sortBy: SortType,
  order: SortOrder,
): Student[] {
  const direction = order === 'asc' ? 1 : -1;

  return [...students].sort((a, b) => {
    switch (sortBy) {
      case SortType.Name:
        return direction * a.name.localeCompare(b.name);
      case SortType.Surname:
        return direction * a.surname.localeCompare(b.surname);
      case SortType.Age:
        return direction * (a.age - b.age);
      case SortType.Married:
        return direction * (Number(a.married) - Number(b.married));

      case SortType.AverageGrade: {
        const average = (grades: number[]): number => (grades.length === 0
          ? 0
          : grades.reduce((sum, grade) => sum + grade, 0) / grades.length);

        return direction * (average(a.grades) - average(b.grades));
      }
      default:
        return 0;
    }
  });
}
