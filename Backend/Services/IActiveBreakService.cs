using System.Collections.Generic;
using System.Threading.Tasks;
using ActiveBreaksApi.Models;

namespace ActiveBreaksApi.Services
{
    public interface IActiveBreakService
    {
        Task<IEnumerable<ActiveBreak>> GetAllAsync();
        Task<ActiveBreak> GetByIdAsync(int id);
        Task<ActiveBreak> CreateAsync(ActiveBreak activeBreak);
        Task<bool> MarkAsCompletedAsync(int id);
    }
}
