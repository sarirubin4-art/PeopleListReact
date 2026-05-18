using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using PeopleListReact.Data;

namespace PeopleListReact.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeopleController : ControllerBase
    {
        private readonly string _connectionString;
        public PeopleController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [Route("getall")]
        [HttpGet]
        public List<Person> GetAll()
        {
            var repo = new PeopleRepository(_connectionString);
            return repo.GetAll();
        }

        [Route("add")]
        [HttpPost]
        public void Add(Person person)
        {
            var repo = new PeopleRepository(_connectionString);
            repo.AddPerson(person);
        }

        [Route("update")]
        [HttpPost]
        public void Update([FromBody]Person updated)
        {
            var repo = new PeopleRepository(_connectionString);
            repo.UpdatePerson(updated);
        }

        [Route("delete")]
        [HttpPost]
        public void Delete([FromBody]DeleteViewModel vm)
        {
            var repo = new PeopleRepository(_connectionString);
            repo.Delete(vm);
        }

        [Route("deleteMany")]
        [HttpPost]
        public void DeleteMany(DeleteManyViewModel vm)
        {
            var repo = new PeopleRepository(_connectionString);
            repo.DeleteMany(vm);

        }
    }
}
