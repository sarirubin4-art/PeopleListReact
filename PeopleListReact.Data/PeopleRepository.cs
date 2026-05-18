using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PeopleListReact.Data
{
    public class PeopleRepository
    {
        private readonly string _connectionString;
        public PeopleRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public List<Person> GetAll()
        {
            using var ctx = new PeopleDataContext(_connectionString);
            return ctx.People.ToList();
        }

        public void AddPerson(Person p)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            ctx.People.Add(p);
            ctx.SaveChanges();
        }

        public void Delete(DeleteViewModel vm)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            ctx.People.Where(p => p.Id == vm.Id).ExecuteDelete();
        }

        public void UpdatePerson(Person person)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            Person currentPerson = ctx.People.FirstOrDefault(p => p.Id == person.Id);
            if (currentPerson != null && person != null)
            {
                currentPerson.FirstName = person.FirstName;
                currentPerson.LastName = person.LastName;
                currentPerson.Age = person.Age;
            }
            ctx.SaveChanges();
        }

        public void DeleteMany(DeleteManyViewModel vm)
        {
            using var ctx = new PeopleDataContext(_connectionString);
            ctx.People.Where(p => vm.Ids.Contains(p.Id)).ExecuteDelete();
        }
    }
}
