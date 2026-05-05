using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using ActiveBreaksApi.Data;
using ActiveBreaksApi.Models;

namespace ActiveBreaksApi.Services
{
    public class ActiveBreakService : IActiveBreakService
    {
        private readonly EFContext _context;

        public ActiveBreakService(EFContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ActiveBreak>> GetAllAsync()
        {
            return await _context.ActiveBreaks.ToListAsync();
        }

        public async Task<ActiveBreak> GetByIdAsync(int id)
        {
            return await _context.ActiveBreaks.FindAsync(id);
        }

        public async Task<ActiveBreak> CreateAsync(ActiveBreak activeBreak)
        {
            _context.ActiveBreaks.Add(activeBreak);
            await _context.SaveChangesAsync();
            return activeBreak;
        }

        public async Task<bool> MarkAsCompletedAsync(int id)
        {
            var breakItem = await _context.ActiveBreaks.FindAsync(id);
            if (breakItem == null)
            {
                return false;
            }
            breakItem.IsCompleted = true;
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
