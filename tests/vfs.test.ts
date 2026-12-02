import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialVFS,
  normalizePath,
  resolvePath,
  getNodeAtPath,
  getAllTags,
  findPostsAndProjectsByTag,
  SKILLS_JSON,
} from '../src/vfs/fileSystem';

describe('Virtual File System (VFS)', () => {
  it('constructs the expected root directory hierarchy', () => {
    const vfs = createInitialVFS();
    assert.equal(vfs.type, 'dir');
    assert.equal(vfs.path, '/');
    assert.ok(vfs.children);

    for (const dirName of ['about', 'projects', 'posts', 'config', 'bin']) {
      assert.equal(vfs.children[dirName]?.type, 'dir', `Expected /${dirName} directory`);
    }
  });

  it('normalizes home, dot, parent, and duplicate slash paths', () => {
    assert.equal(normalizePath(''), '/');
    assert.equal(normalizePath('~'), '/');
    assert.equal(normalizePath('~/posts'), '/posts');
    assert.equal(normalizePath('/posts/../about/./resume.md'), '/about/resume.md');
    assert.equal(normalizePath('///projects///'), '/projects');
    assert.equal(normalizePath('/../../..'), '/');
  });

  it('resolves relative and absolute target paths from cwd', () => {
    assert.equal(resolvePath('/posts', '.'), '/posts');
    assert.equal(resolvePath('/posts', '..'), '/');
    assert.equal(resolvePath('/posts', '../about/resume.md'), '/about/resume.md');
    assert.equal(resolvePath('/posts', '/config/profile.rc'), '/config/profile.rc');
    assert.equal(resolvePath('/posts', '~'), '/');
    assert.equal(resolvePath('/posts', '~/projects'), '/projects');
  });

  it('retrieves nodes by path and returns null for missing paths', () => {
    const aboutDir = getNodeAtPath('/about');
    assert.equal(aboutDir?.type, 'dir');

    const resumeFile = getNodeAtPath('/about/resume.md');
    assert.equal(resumeFile?.type, 'file');
    assert.ok((resumeFile?.content?.length ?? 0) > 100);

    assert.equal(getNodeAtPath('/does/not/exist'), null);
  });

  it('provides sorted unique tags and matches posts/projects case-insensitively', () => {
    const tags = getAllTags();
    assert.ok(tags.length > 0, 'Expected at least one tag');

    const sortedCopy = [...tags].sort();
    assert.deepEqual(tags, sortedCopy);
    assert.equal(new Set(tags).size, tags.length);

    const sampleTag = tags[0];
    const withoutHash = findPostsAndProjectsByTag(sampleTag);
    const withHash = findPostsAndProjectsByTag(`#${sampleTag.toUpperCase()}`);

    assert.ok(withoutHash.posts.length + withoutHash.projects.length > 0);
    assert.equal(withHash.posts.length, withoutHash.posts.length);
    assert.equal(withHash.projects.length, withoutHash.projects.length);
  });

  it('stores valid JSON in SKILLS_JSON', () => {
    const parsed = JSON.parse(SKILLS_JSON);
    assert.equal(typeof parsed.name, 'string');
    assert.ok(parsed.technical_skills);
    assert.ok(Array.isArray(parsed.technical_skills.languages_and_core));
  });
});
