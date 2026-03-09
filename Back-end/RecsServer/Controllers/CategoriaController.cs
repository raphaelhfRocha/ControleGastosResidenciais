using Microsoft.AspNetCore.Mvc;
using RecsServer.Models;
using RecsServer.Services;

namespace RecsServer.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriaController : ControllerBase
    {
        private readonly ICategoriaService _categoriaService;

        public CategoriaController(ICategoriaService categoriaService)
        {
            _categoriaService = categoriaService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllCategorias()
        {
            try
            {
                var result = await _categoriaService.GetAllCategorias();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, $"Erro interno: {ex.Message}");
            }
        }

        [HttpPost]
        public async Task<IActionResult> CadastrarCategoria([FromBody] Categoria categoria)
        {
            try
            {
                await _categoriaService.CadastrarCategoria(categoria);
                return Created($"api/Categoria/{categoria.Id}", categoria);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, $"Erro interno: {ex.Message}");
            }
        }
    }
}
