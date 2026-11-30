<?php

declare(strict_types=1);

namespace App\Infrastructure\Twig;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Twig\Error\RuntimeError;
use Twig\Extension\AbstractExtension;
use Twig\TwigFilter;

final class InlineSvgExtension extends AbstractExtension
{
    public function __construct(
        #[Autowire('%kernel.project_dir%/assets')]
        private readonly string $assetsDir,
    ) {
    }

    public function getFilters(): array
    {
        return [
            new TwigFilter(
                'inline',
                [$this, 'inlineSvg'],
                ['is_safe' => ['html']],
            ),
        ];
    }

    public function inlineSvg(string $path): string
    {
        if ('svg' !== strtolower(pathinfo($path, PATHINFO_EXTENSION))) {
            throw new RuntimeError(\sprintf(
                'The "inline" filter only accepts SVG files. "%s" given.',
                $path,
            ));
        }

        $assetsDir = realpath($this->assetsDir);
        $file = realpath(
            $this->assetsDir . '/' . ltrim($path, '/')
        );

        if (
            false === $assetsDir
            || false === $file
            || !str_starts_with(
                $file,
                $assetsDir . DIRECTORY_SEPARATOR
            )
            || !is_file($file)
        ) {
            throw new RuntimeError(\sprintf(
                'Unable to find SVG asset "%s".',
                $path,
            ));
        }

        $svg = file_get_contents($file);

        if (false === $svg) {
            throw new RuntimeError(\sprintf(
                'Unable to read SVG asset "%s".',
                $path,
            ));
        }

        // Une déclaration XML n'a rien à faire au milieu d'un document HTML.
        $svg = preg_replace(
            '/^\s*<\?xml[^>]*\?>\s*/i',
            '',
            $svg
        );

        return null !== $svg ? $svg : '';
    }
}
