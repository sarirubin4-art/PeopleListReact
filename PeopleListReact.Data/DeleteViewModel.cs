using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PeopleListReact.Data
{
    public class DeleteViewModel
    {
        public int Id { get; set; }
    }

    public class DeleteManyViewModel
    {
        public List<int> Ids { get; set; }
    }
}
