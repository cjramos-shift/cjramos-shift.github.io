import { act, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { inWindow, renderApp, windowNamed } from '../test/renderApp.jsx';

const RESUME_PATH = '/files/curriculo-claudio-ramos.pdf';

describe('About', () => {
  it('shows who, what and the next steps, with highlights as plain markup (RF08, RNF08)', () => {
    renderApp();
    const about = inWindow('Sobre mim');
    expect(about.getByRole('heading', { level: 3, name: 'Cláudio Ramos' })).toBeTruthy();
    expect(about.getByText('Desenvolvedor Full Stack')).toBeTruthy();
    expect(about.getByText('mais de 5 anos de experiência').tagName).toBe('STRONG');
    expect(about.getByRole('list', { name: 'Áreas de atuação' }).children).toHaveLength(3);
    const resumeLink = about.getByRole('link', { name: 'Baixar currículo' });
    expect(resumeLink.getAttribute('href')).toBe(RESUME_PATH);
    expect(resumeLink.hasAttribute('download')).toBe(true);
  });

  it('opens Projects and Contact from its buttons', async () => {
    const user = renderApp();
    await user.click(inWindow('Sobre mim').getByRole('button', { name: 'Ver projetos' }));
    expect(windowNamed('Projetos')).toBeTruthy();
    await user.click(inWindow('Sobre mim').getByRole('button', { name: 'Contato' }));
    expect(windowNamed('Contato')).toBeTruthy();
  });

  it('keeps contact details one click away, with safe external links (RF09, RC06)', async () => {
    const user = renderApp();
    const about = inWindow('Sobre mim');
    const contactDisclosure = about.getByText('Dados pessoais e contato').closest('details');
    expect(contactDisclosure.open).toBe(false);
    await user.click(about.getByText('Dados pessoais e contato'));
    expect(contactDisclosure.open).toBe(true);
    expect(about.getByRole('link', { name: 'cjramos96@protonmail.com' }).getAttribute('href')).toBe(
      'mailto:cjramos96@protonmail.com',
    );
    const linkedin = about.getByRole('link', { name: /linkedin\.com\/in\/claudiojcramos.*abre em nova aba/ });
    expect(linkedin.getAttribute('target')).toBe('_blank');
    expect(linkedin.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('is fully translated in English', () => {
    renderApp({ locale: 'en' });
    const about = inWindow('About me');
    expect(about.getByText('Full Stack Developer')).toBeTruthy();
    expect(about.getByRole('link', { name: 'Download résumé' })).toBeTruthy();
  });
});

describe('jumping between apps on a phone (WM06, ND-20)', () => {
  it('replaces the open app, and Back walks back through the apps to the home screen', async () => {
    const user = renderApp({ isPortable: true });
    await user.click(inWindow('Sobre mim').getByRole('button', { name: 'Ver projetos' }));
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
    expect(windowNamed('Projetos')).toBeTruthy();
    expect(window.location.hash).toBe('#projects');

    await act(async () => window.history.back());
    await waitFor(() => expect(windowNamed('Sobre mim')).toBeTruthy());
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
    expect(window.location.hash).toBe('#about');

    await act(async () => window.history.back());
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(window.location.hash).toBe('');
  });
});

describe('Experience', () => {
  it('lists the jobs from the most recent, with only the current one expanded (RF10, RC02)', () => {
    renderApp({ url: '/#experience' });
    const jobs = windowNamed('Experiência').querySelectorAll('ol > li');
    const disclosures = windowNamed('Experiência').querySelectorAll('details');
    expect(disclosures).toHaveLength(4);
    expect([...disclosures].map((disclosure) => disclosure.open)).toEqual([true, false, false, false]);
    expect(jobs[0].querySelector('summary').textContent).toBe('Desenvolvedor Full Stack Pleno SMAR APD 07/2025 – atual');
  });

  it('opens the related project straight at its details', async () => {
    const user = renderApp({ url: '/#experience' });
    await user.click(inWindow('Experiência').getByRole('button', { name: 'API CADIN Municipal' }));
    expect(inWindow('Projetos').getByRole('heading', { level: 3, name: 'API CADIN Municipal' })).toBeTruthy();
  });

  it('switches an open Projects list to the related project', async () => {
    const user = renderApp({ url: '/#projects' });
    await user.click(screen.getByRole('button', { name: 'Iniciar' }));
    await user.click(within(screen.getByRole('group', { name: 'Menu Iniciar' })).getByRole('button', { name: 'Experiência' }));
    await user.click(inWindow('Experiência').getByRole('button', { name: 'API CADIN Municipal' }));
    expect(inWindow('Projetos').getByRole('button', { name: 'Voltar para a lista' })).toBeTruthy();
  });

  it('uses English dates and texts', () => {
    renderApp({ url: '/#experience', locale: 'en' });
    expect(inWindow('Experience').getByText('07/2025 – present')).toBeTruthy();
    expect(inWindow('Experience').getByText('Mid-level Full Stack Developer')).toBeTruthy();
  });
});

describe('Skills', () => {
  it('groups technologies with the years stated in the résumé (RF11)', () => {
    renderApp({ url: '/#skills' });
    const skills = inWindow('Habilidades');
    expect(skills.getAllByRole('heading', { level: 3 })).toHaveLength(6);
    expect(skills.getByText(/RabbitMQ/).textContent).toBe('RabbitMQ · 2 anos');
  });

  it('is translated in English', () => {
    renderApp({ url: '/#skills', locale: 'en' });
    expect(inWindow('Skills').getByRole('heading', { name: 'Databases' })).toBeTruthy();
    expect(inWindow('Skills').getByText(/RabbitMQ/).textContent).toBe('RabbitMQ · 2 years');
  });
});

describe('Projects', () => {
  it('groups projects into professional and GitHub folders (RF12, ND-03)', () => {
    renderApp({ url: '/#projects' });
    const projects = inWindow('Projetos');
    const folders = projects.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
    expect(folders).toEqual(['Profissionais', 'GitHub']);
    expect(projects.getByRole('button', { name: /Soturno .* 2026 – atual Em desenvolvimento$/ })).toBeTruthy();
    expect(projects.getByRole('button', { name: /Pokédex .* 2021 · atualizado em 2024$/ })).toBeTruthy();
  });

  it('opens a project, moves focus to it and returns focus to the list item', async () => {
    const user = renderApp({ url: '/#projects' });
    await user.click(inWindow('Projetos').getByRole('button', { name: /^Acervo/ }));
    const heading = inWindow('Projetos').getByRole('heading', { level: 3, name: 'Acervo' });
    expect(document.activeElement).toBe(heading);
    expect(inWindow('Projetos').getByText(/Desenvolvido com IA generativa/)).toBeTruthy();
    const repository = inWindow('Projetos').getByRole('link', { name: /Ver código no GitHub/ });
    expect(repository.getAttribute('href')).toBe('https://github.com/cjramos-shift/acervo-gerenciador');

    await user.click(inWindow('Projetos').getByRole('button', { name: 'Voltar para a lista' }));
    expect(document.activeElement).toBe(inWindow('Projetos').getByRole('button', { name: /^Acervo/ }));
  });

  it('explains why professional projects have no repository (ID-07)', async () => {
    const user = renderApp({ url: '/#projects' });
    await user.click(inWindow('Projetos').getByRole('button', { name: /^API CADIN Municipal/ }));
    expect(inWindow('Projetos').getByText('Código da empresa: sem repositório público.')).toBeTruthy();
    expect(inWindow('Projetos').queryByRole('link', { name: /GitHub/ })).toBeNull();
    expect(inWindow('Projetos').queryByText(/IA generativa/)).toBeNull();
  });

  it('offers the live demo when there is one', async () => {
    const user = renderApp({ url: '/#projects', locale: 'en' });
    await user.click(inWindow('Projects').getByRole('button', { name: /^Pokédex/ }));
    expect(inWindow('Projects').getByRole('link', { name: /Open live demo/ }).getAttribute('href')).toBe(
      'https://cjramos-shift.github.io/pokedex/',
    );
  });
});

describe('Résumé', () => {
  it('downloads the PDF and tells the file language (RF13, ID-04)', () => {
    renderApp({ url: '/#resume', locale: 'en' });
    const resume = inWindow('Resume.pdf');
    const download = resume.getByRole('link', { name: 'Download PDF (Portuguese)' });
    expect(download.getAttribute('href')).toBe(RESUME_PATH);
    expect(download.getAttribute('download')).toBe('curriculo-claudio-ramos.pdf');
    expect(resume.getByText('Portuguese')).toBeTruthy();
    expect(resume.getByText('PDF · 108 KB · updated 12/2026')).toBeTruthy();
  });
});
