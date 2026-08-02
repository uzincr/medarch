import os
import re

ROOT_DIR = r"e:\ikromjon\Medarch"

# Exclude directories
EXCLUDE_DIRS = {
    '.git', '.vscode', '.gradle', 'build', '.dart_tool', 
    'node_modules', '.next', 'Pods', '.idea', 'dist', 'bin'
}

# Text extensions to read/write
TEXT_EXTENSIONS = {
    '.java', '.properties', '.gradle', '.kts', '.kt', '.xml', '.html', 
    '.js', '.ts', '.tsx', '.json', '.yaml', '.yml', '.md', '.txt', 
    '.dart', '.py', '.plist', '.pbxproj', '.storyboard', '.xib', 
    '.conf', '.sh', '.bat', '.cmd', '.env', '.gitignore', '.h', 
    '.m', '.swift', '.strings'
}

REPLACEMENTS = [
    ('med_id_app', 'medarch_app'),
    ('med-id-backend', 'medarch-backend'),
    ('MED-ID', 'MEDARCH'),
    ('Med-ID', 'Medarch'),
    ('med-id', 'medarch'),
    ('MEDID', 'MEDARCH'),
    ('MedID', 'Medarch'),
    ('MedId', 'Medarch'),
    ('medId', 'medarch'),
    ('medid', 'medarch'),
]

def should_process_dir(dir_name):
    return dir_name not in EXCLUDE_DIRS

def should_process_file(file_path):
    name = os.path.basename(file_path)
    if name == 'Dockerfile' or name == 'rename_project.py':
        return name == 'Dockerfile'
    _, ext = os.path.splitext(name)
    return ext.lower() in TEXT_EXTENSIONS

def read_file_with_encoding(file_path):
    encodings = ['utf-8-sig', 'utf-8', 'utf-16', 'utf-16le', 'utf-16be', 'latin-1']
    for enc in encodings:
        try:
            with open(file_path, 'r', encoding=enc) as f:
                content = f.read()
            return content, enc
        except (UnicodeDecodeError, LookupError):
            continue
    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        return f.read(), 'utf-8'

def replace_content(content):
    modified = False
    new_content = content
    for old, new in REPLACEMENTS:
        if old in new_content:
            new_content = new_content.replace(old, new)
            modified = True
    return new_content, modified

def rename_string(name):
    new_name = name
    for old, new in REPLACEMENTS:
        # Match case-insensitively or replace directly
        new_name = new_name.replace(old, new)
    return new_name

def run(dry_run=True):
    print(f"--- Starting rename process (Dry Run = {dry_run}) ---")
    
    files_to_modify = []
    files_to_rename = []
    dirs_to_rename = []
    
    # 1. Walk and collect
    for root, dirs, files in os.walk(ROOT_DIR):
        # Filter dirs in-place to prevent walking into excluded directories
        dirs[:] = [d for d in dirs if should_process_dir(d)]
        
        for d in dirs:
            new_d = rename_string(d)
            if new_d != d:
                full_path = os.path.join(root, d)
                dirs_to_rename.append(full_path)
                
        for f in files:
            full_path = os.path.join(root, f)
            if should_process_file(full_path):
                files_to_modify.append(full_path)
            
            new_f = rename_string(f)
            if new_f != f:
                files_to_rename.append(full_path)

    print(f"Found {len(files_to_modify)} text files to check for content replacement.")
    print(f"Found {len(files_to_rename)} files to rename.")
    print(f"Found {len(dirs_to_rename)} directories to rename.")
    
    # 2. Content replacements
    modified_count = 0
    for file_path in files_to_modify:
        try:
            content, encoding = read_file_with_encoding(file_path)
            new_content, modified = replace_content(content)
            if modified:
                modified_count += 1
                if dry_run:
                    print(f"[DRY-RUN] Would modify file ({encoding}): {os.path.relpath(file_path, ROOT_DIR)}")
                else:
                    with open(file_path, 'w', encoding=encoding) as f:
                        f.write(new_content)
                    print(f"Modified file ({encoding}): {os.path.relpath(file_path, ROOT_DIR)}")
        except Exception as e:
            print(f"Error processing content of {file_path}: {e}")
            
    print(f"Total files modified: {modified_count}")
    
    # 3. Rename files
    # Sort files by path length descending to rename deeper files first
    files_to_rename.sort(key=len, reverse=True)
    for file_path in files_to_rename:
        dir_name = os.path.dirname(file_path)
        base_name = os.path.basename(file_path)
        new_base = rename_string(base_name)
        new_path = os.path.join(dir_name, new_base)
        
        if dry_run:
            print(f"[DRY-RUN] Would rename file: {os.path.relpath(file_path, ROOT_DIR)} -> {os.path.relpath(new_path, ROOT_DIR)}")
        else:
            try:
                os.rename(file_path, new_path)
                print(f"Renamed file: {os.path.relpath(file_path, ROOT_DIR)} -> {os.path.relpath(new_path, ROOT_DIR)}")
            except Exception as e:
                print(f"Error renaming file {file_path}: {e}")
                
    # 4. Rename directories
    # Sort directories by path depth (length) descending so deepest are renamed first
    dirs_to_rename.sort(key=len, reverse=True)
    for dir_path in dirs_to_rename:
        parent_dir = os.path.dirname(dir_path)
        dir_name = os.path.basename(dir_path)
        new_dir_name = rename_string(dir_name)
        new_path = os.path.join(parent_dir, new_dir_name)
        
        if dry_run:
            print(f"[DRY-RUN] Would rename directory: {os.path.relpath(dir_path, ROOT_DIR)} -> {os.path.relpath(new_path, ROOT_DIR)}")
        else:
            try:
                os.rename(dir_path, new_path)
                print(f"Renamed directory: {os.path.relpath(dir_path, ROOT_DIR)} -> {os.path.relpath(new_path, ROOT_DIR)}")
            except Exception as e:
                print(f"Error renaming directory {dir_path}: {e}")

if __name__ == '__main__':
    # Run in dry-run mode first to verify
    import sys
    dry_run = True
    if len(sys.argv) > 1 and sys.argv[1] == '--execute':
        dry_run = False
    run(dry_run=dry_run)
