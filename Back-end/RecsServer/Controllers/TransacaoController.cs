using Microsoft.AspNetCore.Mvc;
using RecsServer.Models;
using RecsServer.Services;

namespace RecsServer.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TransacaoController : ControllerBase
    {
        private readonly ITransacaoService _transacaoService;

        public TransacaoController(ITransacaoService transacaoService)
        {
            _transacaoService = transacaoService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllTransacoes()
        {
            try
            {
                var result = await _transacaoService.GetAllTransacoes();
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, $"Erro interno: {ex.Message}");
            }
        }

        [HttpPost]
        public async Task<IActionResult> CadastrarTransacao([FromBody] Transacao transacao)
        {
            try
            {
                await _transacaoService.CadastrarTransacao(transacao);
                return Created($"api/Transacao/{transacao.Id}", transacao);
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
