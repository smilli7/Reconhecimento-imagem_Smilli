# pyrefly: ignore [missing-import]
import pygame
# pyrefly: ignore [missing-import]
import sys
from settings import *
from player import Player
from bullet import Bullet
from asteroid import Asteroid

def main():
    # Inicializa o Pygame
    pygame.init()
    screen = pygame.display.set_mode((WIDTH, HEIGHT))
    pygame.display.set_caption("Atari Asteroids")
    clock = pygame.time.Clock()
    
    # Fonte para textos (pontuação e Game Over)
    # Inicializando fonte padrão do pygame
    font = pygame.font.SysFont(None, 40)
    game_over_font = pygame.font.SysFont(None, 60)

    # Criação dos grupos de Sprites
    all_sprites = pygame.sprite.Group()
    asteroids = pygame.sprite.Group()
    bullets = pygame.sprite.Group()

    # Cria a nave do jogador
    player = Player()
    all_sprites.add(player)

    # Variáveis de estado do jogo
    score = 0
    running = True
    game_over = False
    spawn_timer = 0
    current_spawn_rate = INITIAL_SPAWN_RATE

    while running:
        # Define a taxa de FPS
        clock.tick(FPS)

        # 1. Processamento de Eventos (Inputs)
        for event in pygame.event.get():
            # Fechar a janela
            if event.type == pygame.QUIT:
                running = False
            
            if event.type == pygame.KEYDOWN:
                # Disparar com a barra de espaço
                if event.key == pygame.K_SPACE and not game_over:
                    bullet = Bullet(player.rect.centerx, player.rect.top)
                    all_sprites.add(bullet)
                    bullets.add(bullet)
                
                # Reiniciar após Game Over com a tecla 'R'
                if event.key == pygame.K_r and game_over:
                    game_over = False
                    score = 0
                    current_spawn_rate = INITIAL_SPAWN_RATE
                    all_sprites.empty()
                    asteroids.empty()
                    bullets.empty()
                    player = Player()
                    all_sprites.add(player)

        # 2. Atualização dos Elementos (se o jogo estiver rodando)
        if not game_over:
            # Gerador de Asteroides
            spawn_timer += 1
            if spawn_timer >= current_spawn_rate:
                spawn_timer = 0
                
                # Fator de dificuldade (aumenta a cada 100 pontos)
                difficulty_level = score // 100
                speed_multiplier = 1 + (difficulty_level * 0.2)
                
                # Diminui o tempo de spawn (até o limite MIN_SPAWN_RATE)
                current_spawn_rate = max(MIN_SPAWN_RATE, INITIAL_SPAWN_RATE - (difficulty_level * 10))

                asteroid = Asteroid(speed_multiplier)
                all_sprites.add(asteroid)
                asteroids.add(asteroid)

            # Atualiza a posição de todos os sprites
            all_sprites.update()

            # Checa colisão entre Tiros e Asteroides
            # O terceiro e quarto parâmetros como 'True' destroem ambos no impacto
            hits = pygame.sprite.groupcollide(asteroids, bullets, True, True)
            for hit in hits:
                score += 10 # Aumenta a pontuação

            # Checa colisão entre Jogador e Asteroides
            hits = pygame.sprite.spritecollide(player, asteroids, False)
            if hits:
                game_over = True

            # Checa se algum asteroide passou do limite inferior da tela
            for ast in asteroids:
                if ast.rect.top > HEIGHT:
                    game_over = True

        # 3. Renderização (Desenhar na tela)
        # Preenche o fundo com a cor preta
        screen.fill(BLACK)
        
        # Desenha todos os sprites
        all_sprites.draw(screen)

        # Desenha a pontuação
        score_text = font.render(f"Pontos: {score}", True, WHITE)
        screen.blit(score_text, (10, 10))

        # Se houver Game Over, desenha a mensagem na tela
        if game_over:
            text1 = game_over_font.render("GAME OVER", True, RED)
            text1_rect = text1.get_rect(center=(WIDTH/2, HEIGHT/2 - 30))
            screen.blit(text1, text1_rect)

            text2 = font.render("Pressione 'R' para reiniciar", True, WHITE)
            text2_rect = text2.get_rect(center=(WIDTH/2, HEIGHT/2 + 30))
            screen.blit(text2, text2_rect)

        # Atualiza a tela ("flip" troca o buffer do pygame)
        pygame.display.flip()

    pygame.quit()
    sys.exit()

if __name__ == "__main__":
    main()
